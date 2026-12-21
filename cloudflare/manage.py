"""Start and stop the private connector on demand. No background scheduler."""
import argparse
import fcntl
import http.client
import json
import os
from pathlib import Path
import shutil
import signal
import socket
import subprocess
import sys
import time

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
STATE = ROOT / ".intelligence.local"
BIN = ROOT / "backend/.venv/bin"
HOST = "127.0.0.1"
SERVICES = {"backend": (8600, "/api/v1/health"), "gateway": (18600, "/__access"),
            "tunnel": (19602, "/ready")}
LABEL = {"backend": "真实后端", "gateway": "密码网关", "tunnel": "专用通道"}
os.environ["PATH"] = "/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"


def check_path(path):
    resolved = path.resolve()
    for name in ("Mobile Documents", "CloudStorage", "Application Support/CloudDocs"):
        if resolved.is_relative_to(Path.home() / "Library" / name):
            raise RuntimeError("请在本地项目目录运行")
    return resolved


def healthy(name):
    port, path = SERVICES[name]
    conn = http.client.HTTPConnection(HOST, port, timeout=2)
    try:
        conn.request("GET", path)
        r = conn.getresponse()
        if name == "gateway":
            return r.status == 401
        if r.status != 200:
            return False
        data = json.loads(r.read(8192))
        if name == "backend":
            return data["success"] and data["data"]["mode"] == "live"
        return data["readyConnections"] > 0
    except (OSError, ValueError, KeyError, TypeError, http.client.HTTPException):
        return False
    finally:
        conn.close()


def identity(pid):
    if not isinstance(pid, int) or pid <= 1:
        return ""
    return subprocess.run(["/bin/ps", "-ww", "-p", str(pid), "-o", "lstart=,command="],
                          env={**os.environ, "LC_ALL": "C"}, capture_output=True, text=True).stdout.strip()


def record(name):
    return STATE / (name + ".pid.json")


def owned(name):
    path = record(name)
    if not path.exists():
        return None
    info = json.loads(path.read_text())
    pid = info["pid"]
    if info["identity"] and identity(pid) == info["identity"]:
        return pid
    return None


def stop(name):
    pid = owned(name)
    if pid:
        print("正在停止" + LABEL[name], flush=True)
        try:
            os.kill(pid, signal.SIGTERM)
        except ProcessLookupError:
            pass
        deadline = time.monotonic() + 40
        while owned(name):
            if time.monotonic() > deadline:
                raise RuntimeError(LABEL[name] + "仍在处理请求，请稍后重试")
            time.sleep(.25)
    record(name).unlink(missing_ok=True)


def start():
    cf = shutil.which("cloudflared")
    if not cf:
        raise RuntimeError("找不到 cloudflared，请先安装")
    for path in [STATE / "login.json", STATE / "tunnel.token"]:
        if path.is_symlink() or not path.is_file() or path.stat().st_mode & 0o077:
            raise RuntimeError(f"请检查 {path} 是否存在且权限为 600")
    for file in [BIN / "python", BIN / "mirofish-intel", HERE / "gateway.py", Path(cf), ROOT / ".env"]:
        if not check_path(file).is_file():
            raise RuntimeError("缺少文件 " + str(file))
    commands = {
        "backend": [BIN / "mirofish-intel", "--host", HOST, "--port", "8600"],
        "gateway": [BIN / "python", HERE / "gateway.py"],
        "tunnel": [cf, "tunnel", "--no-autoupdate", "--protocol", "http2", "--metrics",
                   HOST + ":19602", "run", "--token-file", STATE / "tunnel.token"],
    }
    created = []
    try:
        for name, command in commands.items():
            if owned(name):
                if not healthy(name):
                    raise RuntimeError(LABEL[name] + "尚未就绪，请稍后查看状态或执行 restart")
                continue
            if name == "backend" and healthy(name):
                print("复用已有真实后端，停止通道时会保留它。", flush=True)
                continue
            port = SERVICES[name][0]
            with socket.socket() as sock:
                if sock.connect_ex((HOST, port)) == 0:
                    raise RuntimeError(f"端口 {port} 已被占用，已保留现有进程")
            log = STATE / (name + ".log")
            print("正在启动" + LABEL[name], flush=True)
            with log.open("ab") as output:
                process = subprocess.Popen(command, cwd=ROOT, start_new_session=True,
                                           stdin=subprocess.DEVNULL, stdout=output, stderr=output)
            created.append((name, process))
            deadline = time.monotonic() + 45
            while process.poll() is None and time.monotonic() < deadline:
                if healthy(name):
                    fingerprint = identity(process.pid)
                    if fingerprint and process.poll() is None:
                        record(name).write_text(json.dumps({"pid": process.pid, "identity": fingerprint}))
                        break
                time.sleep(.35)
            else:
                raise RuntimeError(f"{LABEL[name]}未就绪，请查看 {log}")
    except BaseException:
        for name, process in reversed(created):
            if process.poll() is None:
                process.terminate()
            record(name).unlink(missing_ok=True)
        raise
    print("真实站已启动  https://intelligence.oracleproto.com/  可关闭此窗口。")


def main():
    os.umask(0o077)
    parser = argparse.ArgumentParser()
    parser.add_argument("action", choices=("start", "stop", "restart", "status"))
    action = parser.parse_args().action
    check_path(ROOT)
    if STATE.is_symlink() or not STATE.is_dir() or STATE.stat().st_mode & 0o077:
        raise RuntimeError("缺少本机配置目录，或目录权限不是 700")
    for file in ["manager.lock", *(n + ext for n in SERVICES for ext in [".pid.json", ".log"])]:
        if (STATE / file).is_symlink():
            raise RuntimeError("不支持通过链接写入运行记录")
    with (STATE / "manager.lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        if action == "status":
            ready = True
            for name in SERVICES:
                ok = healthy(name)
                pid = owned(name)
                print(LABEL[name], "就绪" if ok else "未就绪", f"PID {pid}" if pid else "（外部启动）" if ok else "")
                ready &= ok and (bool(pid) or name == "backend")
            return 0 if ready else 1
        if action in ("stop", "restart"):
            for name in reversed(SERVICES):
                stop(name)
            print("已停止由本工具启动的服务。公开演示站继续运行。")
        if action in ("start", "restart"):
            start()
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (OSError, RuntimeError, ValueError, KeyError) as exc:
        sys.exit("操作失败，请检查本机配置。" + str(exc))
