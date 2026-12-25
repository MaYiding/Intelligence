# 可选部署 · Cloudflare Workers

这套部署将公开演示与受保护的真实工作台分开。域名、账号、网关服务标识和通道令牌均由部署者自行配置。本地或 Docker Compose 运行请直接看 [根目录说明](../README.md)。

| Worker | 构建产物 | 访问方式 |
| --- | --- | --- |
| `intelligence-demo` | `frontend/dist-demo/` | 静态站点，无需连接后端。 |
| `intelligence-live` | `frontend/dist/` | 先经过 Worker 和口令网关验证，再读取网页或访问同源 API。 |

## 1. 构建

在仓库根目录执行对应命令。每次构建都会安装前端依赖、执行前端与 Worker 测试，并检查静态资源。两个任务可在独立的构建环境运行。

```sh
bash cloudflare/build.sh demo
bash cloudflare/build.sh live
```

如使用 Workers Builds，把对应命令配置为构建命令，生产分支可设为 `main`。每个项目分别设置发布命令，按需修改 Worker 名称。域名在 Cloudflare 控制台中分配，默认关闭公共开发地址和预览 URL。

## 2. 公开演示

```sh
npx --yes wrangler@4.176.0 deploy --config cloudflare/demo.jsonc
```

为演示 Worker 绑定独立的自定义域名。访问 `/console/report/demo_company_ai_report` 应能直接看到报告，访问 `/api/v1/health` 应得到 404。不要为演示站连接 API 或提供模型密钥。两站均限制脚本与数据请求的来源为当前站点，不依赖第三方统计脚本。

## 3. 真实工作台

### 在运行后端的主机上

先按根目录说明准备 `.env` 和后端虚拟环境，再安装 `cloudflared`。新建专用 Tunnel，通过 Workers VPC 服务连接到本机口令网关 `127.0.0.1:18600`，网关再访问 `127.0.0.1:8600`。这两个端口都保持本机监听，无需公开源站地址。

```sh
mkdir -p .intelligence.local
chmod 700 .intelligence.local
backend/.venv/bin/python cloudflare/gateway.py --set-password YOUR_USERNAME
```

将 `YOUR_USERNAME` 替换为登录名，按提示输入口令。把通道令牌单独保存到 `.intelligence.local/tunnel.token`，不要把令牌写在命令行、代码或构建参数中。完成后执行以下命令。

```sh
chmod 600 .intelligence.local/tunnel.token
python3 cloudflare/manage.py start
python3 cloudflare/manage.py status
```

管理器会复用已就绪的真实后端，仅停止自己启动和记录的进程。macOS 可使用本目录的启动和停止脚本，或在终端运行管理命令。若可执行文件不在搜索路径内，可用环境变量 `CLOUDFLARED_BIN` 指定。更改口令后用 `python3 cloudflare/manage.py restart` 重启网关。用 `python3 cloudflare/manage.py stop` 停止连接前，请等待正在运行的任务结束。

### 在 Cloudflare 上

- **已有部署**的 `live.jsonc` 通过 Wrangler 的 `inherit` 绑定复用上一个版本名为 `GATEWAY` 的 VPC 服务。配置中的 `unsafe.bindings` 属于实验性接口，升级 Wrangler 前应先验证。只有已经绑定网关的 Worker 可以沿用这一配置。
- **首次部署**时，在同一目录创建 `cloudflare/live.local.jsonc`，复制 `live.jsonc` 的内容并移除整个 `unsafe` 字段，改用下方的 `vpc_services` 字段。把占位符替换为自己创建的服务 ID。首次发布使用本地副本，此后可用仓库配置继承绑定。该副本已被 Git 忽略。

```json
{
  "vpc_services": [
    { "binding": "GATEWAY", "service_id": "<YOUR_VPC_SERVICE_ID>" }
  ]
}
```

```sh
# 首次发布
npx --yes wrangler@4.176.0 deploy --config cloudflare/live.local.jsonc

# 已有绑定的后续发布
npx --yes wrangler@4.176.0 deploy --config cloudflare/live.jsonc
```

将真实工作台的自定义域名分配给这个 Worker。可选的 `www.` 别名会重定向到去掉该前缀的 HTTPS 主域，请一并绑定主域。保持 `assets.run_worker_first` 为真，使页面、静态文件和 API 都经过登录验证。可在部署配置的 `vars.CANONICAL_HOST` 中额外限定主域。

### 验收与排查

未登录访问真实站的 `/console` 和 `/api/v1/health` 都应返回 401。登录后健康接口应返回 `mode=live`。网站口令只用于网关校验。登录后可发起计费的模型请求，请限制账号使用范围。

出现 429 时稍候再试。出现 503 时先检查绑定和本机通道，执行 `python3 cloudflare/manage.py status` 确认三个服务的状态。运行日志与本机配置一起存放在 `.intelligence.local/`。主机休眠、断网或关闭通道时，真实站暂不可用，演示站仍可独立运行。
