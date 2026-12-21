# 情报推演站点与本机启停

| 站点 | 访问方式 | 本机休眠或断网时 |
| --- | --- | --- |
| [公开演示](https://demo.intelligence.oracleproto.com/) · [www](https://www.demo.intelligence.oracleproto.com/) | 直接打开，使用构建时打包的演示快照 | 正常可用 |
| [真实工作台](https://intelligence.oracleproto.com/) · [www](https://www.intelligence.oracleproto.com/) | 浏览器弹出用户名和密码框，www 会保留路径转到主域 | 无法验证身份或使用后端 |

## 平时怎么用

在已配置的 Mac 上，双击 **启动真实站.command**。看到“真实站已启动”就可以关闭终端窗口，打开真实站并输入网站账号。双击 **停止真实站.command** 可关闭通道。启动器没有安装开机自启项，重启电脑后按需再点一次。休眠会使通道暂时断开。

当前机器已将启动器和说明安装到项目根目录的 `.intelligence.local`。在 Finder 访达窗口按 Shift + Command + G，输入本机项目目录并在末尾加上 `/.intelligence.local` 即可进入。仓库同步后，也可直接使用 `cloudflare/` 里的同名脚本。两处共用本机凭据和进程记录。

也可以在项目根目录手动运行下面的命令。每次只执行需要的那一行。

```bash
/usr/bin/python3 .intelligence.local/manage.py start
/usr/bin/python3 .intelligence.local/manage.py status
/usr/bin/python3 .intelligence.local/manage.py stop
/usr/bin/python3 .intelligence.local/manage.py restart
```

启动器按顺序检查或启动真实后端、密码网关和通道。如果已有本项目的真实后端在运行，启动器会复用它。停止时只关闭本工具启动并记录的进程。已有后端如果后来单独退出，重新点一次启动即可。请等正在执行的推演或报告任务完成后再停止本工具启动的后端。

## 修改网站密码

请用较长的随机密码。以下命令只在终端交互输入口令，不会回显。在项目根目录执行，将示例用户名换为要使用的账号。更改后重启网关生效，浏览器可能记住旧密码，可用新的隐私窗口重新登录。

```bash
backend/.venv/bin/python .intelligence.local/gateway.py --set-password YOUR_USERNAME
/usr/bin/python3 .intelligence.local/manage.py restart
```

## 服务边界与排查

- 真实站由 Worker 先验证身份，再提供前端资源。浏览器同源请求的 `/api/v1/` 由网关转发到本机后端。登录后允许正常使用真实功能，包括可能产生费用的模型调用。网站口令不会转发给应用后端。
- 专用 Tunnel 通过 Cloudflare Workers VPC 连接到本机 `127.0.0.1:18600` 的密码网关，无需公网源站域名。后端只监听 `127.0.0.1:8600`。本机 `127.0.0.1:19602/ready` 用于检查通道连接。演示站没有接入该通道。
- 看到 401 时检查网站账号，429 时请等待五分钟。503 时检查电脑网络并运行 `status`，必要时执行 `restart`。本地日志在 `.intelligence.local/` 的 `backend.log`、`gateway.log` 和 `tunnel.log`。已被复用的后端沿用原来的日志位置。
- 在新电脑部署需先按项目说明配置本地后端、数据和 `.env`，安装 `cloudflared`，从 Cloudflare 取得该专用通道的令牌并安全放入 `.intelligence.local/tunnel.token`。目录权限设为 700，令牌权限设为 600。首次可使用 `backend/.venv/bin/python cloudflare/gateway.py --set-password YOUR_USERNAME` 生成本机口令校验文件，然后双击仓库中 `cloudflare/启动真实站.command`。勿将令牌、口令或本机配置目录上传到 Git。

## 自动发布

两个 Cloudflare Workers 项目通过 Workers Builds 分别跟踪 GitHub 仓库的 `main` 分支。推送后各自执行测试、构建和发布。仅保存在本地的修改不会上线。真实后端和本机网关仍由本机运行，云端构建不会替换它们。

| 项目 | 在仓库根目录执行的构建命令 | 发布命令 |
| --- | --- | --- |
| intelligence-demo | `bash cloudflare/build.sh demo` | `npx --yes wrangler@4.176.0 deploy --config cloudflare/demo.jsonc` |
| intelligence-live | `bash cloudflare/build.sh live` | `npx --yes wrangler@4.176.0 deploy --config cloudflare/live.jsonc` |

每次发布可在 GitHub 提交检查和 Cloudflare 对应项目的 Builds 页面核对提交号与结果。
