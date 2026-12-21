"""Local Basic Auth gate for one Cloudflare VPC service. Never listen off loopback."""
from __future__ import annotations

import argparse
import asyncio
import base64
import getpass
import hashlib
import hmac
import json
import os
import secrets
import time
from collections import deque
from contextlib import asynccontextmanager
from pathlib import Path

import httpx
import uvicorn
from starlette.applications import Starlette
from starlette.requests import Request
from starlette.responses import Response, StreamingResponse
from starlette.routing import Route
from starlette.background import BackgroundTask

PRIVATE = Path(__file__).resolve().parent.parent / ".intelligence.local"
CREDENTIALS = PRIVATE / "login.json"
BACKEND = "http://127.0.0.1:8600"
PERIOD = 300


def derive(salt, login):
    return hashlib.scrypt(login, salt=salt, n=2**15, r=8, p=1, maxmem=64*1024*1024)


def set_password(username):
    if not username or ":" in username:
        raise SystemExit("请输入不含冒号的用户名")
    password = getpass.getpass("网站密码（不会回显）: ")
    if not password or password != getpass.getpass("再次输入: "):
        raise SystemExit("密码为空或两次输入不一致")
    salt = secrets.token_bytes(16)
    key = derive(salt, (username + ":" + password).encode())
    temp = PRIVATE / (secrets.token_hex(12) + ".tmp")
    with temp.open("x") as f:
        json.dump({"salt": salt.hex(), "hash": key.hex()}, f)
    os.replace(temp, CREDENTIALS)
    print("已保存加盐口令校验值，重启网关后生效。")


class Gate:
    def __init__(self, login):
        self.salt = bytes.fromhex(login["salt"])
        self.expected = bytes.fromhex(login["hash"])
        self.success = None
        self.failures = deque()
        self.lock = asyncio.Lock()

    async def check(self, value, visitor):
        try:
            scheme, encoded = value.split(" ", 1)
            if scheme.lower() != "basic" or len(encoded) > 1024:
                return 401
            login = base64.b64decode(encoded, validate=True)
        except (ValueError, TypeError):
            return 401
        fingerprint = hashlib.sha256(login).digest()
        async with self.lock:
            if self.success is not None and hmac.compare_digest(fingerprint, self.success):
                return 204
            now = time.monotonic()
            while self.failures and self.failures[0][0] < now - PERIOD:
                self.failures.popleft()
            if len(self.failures) >= 25 or sum(ip == visitor for _, ip in self.failures) >= 5:
                return 429
            if hmac.compare_digest(await asyncio.to_thread(derive, self.salt, login), self.expected):
                self.success = fingerprint
                return 204
            self.failures.append((now, visitor))
            return 401


@asynccontextmanager
async def lifespan(app):
    app.state.gate = Gate(json.loads(CREDENTIALS.read_text()))
    async with httpx.AsyncClient(base_url=BACKEND, trust_env=False, timeout=300, follow_redirects=False) as client:
        app.state.client = client
        yield


async def handle(request: Request):
    status = await request.app.state.gate.check(request.headers.get("authorization", ""), request.headers.get("x-visitor-ip", "unknown"))
    if status != 204:
        return Response(status_code=status)
    if request.url.path == "/__access":
        return Response(status_code=204)
    if not request.url.path.startswith("/api/v1/"):
        return Response(status_code=404)
    # The upstream is fixed. Neither browser credentials nor CF headers enter FastAPI.
    headers = {"accept-encoding": "gzip"}
    if "content-type" in request.headers:
        headers["content-type"] = request.headers["content-type"]
    client = request.app.state.client
    path = request.scope["raw_path"].decode("ascii")
    if not path.startswith("/api/v1/"):
        return Response(status_code=404)
    url = httpx.URL(BACKEND + path).copy_with(query=request.scope.get("query_string") or None)
    upstream = client.build_request(request.method, url, headers=headers,
                                    content=request.stream() if request.method == "POST" else None)
    try:
        response = await client.send(upstream, stream=True)
    except httpx.HTTPError:
        return Response(status_code=503)
    if response.is_redirect:
        await response.aclose()
        return Response(status_code=404)
    allowed = {"content-type", "content-encoding", "content-disposition"}
    return StreamingResponse(response.aiter_raw(), status_code=response.status_code,
                             headers={k:v for k,v in response.headers.items() if k in allowed},
                             background=BackgroundTask(response.aclose))


app = Starlette(routes=[Route("/{path:path}", handle, methods=["GET", "POST", "HEAD"])], lifespan=lifespan)
if __name__ == "__main__":
    os.umask(0o077)
    if PRIVATE.is_symlink():
        raise SystemExit("本机配置目录不能是符号链接")
    PRIVATE.mkdir(mode=0o700, exist_ok=True)
    if PRIVATE.stat().st_mode & 0o077:
        raise SystemExit("请将本机配置目录权限限制为 700")
    parser = argparse.ArgumentParser()
    parser.add_argument("--set-password", metavar="USER")
    args = parser.parse_args()
    if args.set_password:
        set_password(args.set_password)
    else:
        uvicorn.run(app, host="127.0.0.1", port=18600, access_log=False, proxy_headers=False)
