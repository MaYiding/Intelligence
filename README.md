# Intelligence · 企业情报推演

从一组企业报道出发，查看事件如何合并成图谱，再观察不同角色怎样解读同一批证据。报告中的数字、图表和发言可以回到原文核对。

| 要做什么 | 选择 | 需要什么 | 入口 |
| --- | --- | --- | --- |
| 演示完整案例，浏览报告和问答 | **Mock 演示** | Node.js，或 Docker Compose | [本机 3100](http://127.0.0.1:3100/console) |
| 选企业建图、追加资料、运行新推演 | **真实模式** | 前端、Python 后端和自备的模型服务，或 Docker Compose 和模型服务 | [本机 3180](http://127.0.0.1:3180/console) |

在仓库选择 **Code → Download ZIP**，解压并进入含 `README.md` 的目录。以下命令都从这个目录运行。两套模式共用界面，分别构建，支持同时启动。首次安装依赖或拉取容器镜像需要联网。

## 一、快速体验 Mock

准备 Node.js 22.12 或更新版本及 npm。无需 Python、数据库、模型密钥或 `.env`。

```sh
npm --prefix frontend ci
npm --prefix frontend run dev:demo
```

打开 [演示首页](http://127.0.0.1:3100/console)，点击「开始完整演示」。如果只想看研究结果，可直接打开 [报告成稿](http://127.0.0.1:3100/console/report/demo_company_ai_report)。

### 案例 · 企业的 AI 投入，如何变成业务价值？

| 阶段 | 值得看的内容 |
| --- | --- |
| 01 情报入库 | 查看资料登记、事件抽取与合并、信息抽取、入库判定和历史复审。[企业图谱](http://127.0.0.1:3100/console/process/demo_company_ai?view=graph) 默认显示扩展视图的 1,200 个节点，另有核心、重点、全量三档。 |
| 02 环境搭建 | 240 个虚构个人角色、37 家来源机构和 96 篇初始报道。可查看个人角色的职业、性格和活跃时段。 |
| 03 双平台推演 | 资讯广场和话题社区交替更新。4 轮共 336 条消息，区分出版机构的报道与角色的模拟观点。 |
| 04 报告生成 | [回放 48 步研究过程](http://127.0.0.1:3100/console/report/demo_company_ai_report?replay=1)，从提纲和 8 次检索到分章写作、复核与汇总。成稿共 12 章、47 节、33,673 个正文汉字、44 条原文引证，可导出 Markdown。 |
| 05 深度互动 | [进入问答](http://127.0.0.1:3100/console/interaction/demo_company_ai_report)，从 8 个报告问题中选择，或按职业、MBTI 检索角色并查看 480 份预录回答。 |

回放支持暂停、调速、跳到完成和重播。浏览器在当前标签页保留进度。演示只加载同站静态文件，查看摘录无需联网。主动打开原始报道会前往发布方网站。若要断网演示，先构建并在本机启动静态预览，保留服务进程即可。

```sh
npm --prefix frontend run build:demo
npm --prefix frontend run preview:demo
```

## 二、启动真实模式

后端使用 Python 3.12、[uv](https://docs.astral.sh/uv/) 和 SQLite，支持 Linux、macOS，Windows 可用 WSL2 或下方的 Docker Compose。以下命令以 POSIX shell 为例。

### 1. 配置服务

首次使用时执行以下命令。已有 `.env` 时保留原文件。

```sh
test -f .env || cp .env.sample .env
uv sync --project backend --locked --python 3.12
```

编辑根目录的 `.env`。配置项说明见 [示例文件](.env.sample)，也可在后端进程中注入同名环境变量，环境变量优先。

| 配置项 | 用途 |
| --- | --- |
| `JEV_API_KEY`、`JEV_BASE_URL`、`JEV_MODEL` | 事件边界、合并与入库判定。示例已给出默认的 Decisions 接口和模型，需自备有效密钥。 |
| `GEN_API_KEY`、`GEN_BASE_URL`、`GEN_MODEL` | 候选关系抽取、角色与报告生成、追问。填写兼容 Chat Completions 的基础地址，通常以 `/v1` 结尾。代码会追加 `/chat/completions`。 |
| `GEN_REASONING_EFFORT`、`GEN_JSON_MODE` | 可选。按服务能力填写推理档位和 JSON 输出开关。 |
| `MI_HTTP_PROXY`、`MI_NO_PROXY` | 后端出网代理与直连名单。默认直连。 |
| `MI_CORPUS_DIR`、`MI_STATE_DIR` | 默认从 `data/corpus` 读取资料，向 `data/state` 写入图谱、报告、缓存及用量。相对路径以仓库根目录为基准。 |
| `VITE_API_MODE`、`VITE_API_BASE_URL` | 真实模式保留 `live` 与 `/api/v1`。所有 `VITE_` 变量都应视为公开信息。 |

**费用与数据**　仅启动和查看配置状态不会发起模型请求。开始建图、推演、报告和追问时，所选资料或相关摘录会发送到配置的服务，可能产生费用。请先确认资料可以提交，并检查服务额度。没有生成服务时可用规则提取候选并通过判定服务建图。

### 2. 启动后端与前端

在第一个终端启动 API。

```sh
backend/.venv/bin/mirofish-intel --host 127.0.0.1 --port 8600
```

在第二个终端检查 [健康状态](http://127.0.0.1:8600/api/v1/health) 并启动真实前端。已安装前端依赖时可跳过 `npm ci`。

```sh
curl -fsS http://127.0.0.1:8600/api/v1/health
npm --prefix frontend ci
npm --prefix frontend run dev
```

检查 `mode` 为 `live`，完整运行还需 `review_ready` 和 `gen_configured` 为真、`cache_only` 为假。状态只说明配置是否齐备，实际可用性取决于服务的鉴权、额度和接口兼容性。

### 3. 创建第一份研究

1. 打开 [真实工作台](http://127.0.0.1:3180/console)，在「创建首个图谱」勾选企业，核对资料篇数后点击「调用模型并建图」。可先选少量企业验证入库。
2. 在「入库过程与图谱」查看各阶段进度、处理结果和原文。返回首页后仍可打开进行中的项目，失败的项目也可进入重试。
3. 建图完成后进入环境搭建，开始角色推演，生成报告，再向报告或角色追问。企业和证据覆盖面会影响角色数量与报告篇幅。
4. 已有图谱可直接开始新推演。追加资料或重放请在图谱页操作。输入、模型和相关参数没有变化时，流水线可以复用已保存结果。

## 三、部署

### Docker Compose

安装 Docker 和 Compose v2 或更新版。按需选择一种或两种服务。Mock 无需创建配置文件。真实模式先按上文准备根目录 `.env`，容器只在运行时挂载它。

```sh
# 演示站，端口 3100
docker compose --profile demo up -d --build

# 真实站和后端，端口 3180
docker compose --profile live up -d --build

# 两套同时运行
docker compose --profile demo --profile live up -d --build
```

默认只在本机回环地址开放前端端口。真实站通过 Nginx 将同源 `/api/` 请求转到后端。容器内固定使用随包语料和独立的 `intelligence-state` 数据卷，宿主机原有的数据库不会被挂载。容器中的回环地址指向容器自身，请填写后端容器可以访问的模型地址。

用 `docker compose --profile demo --profile live down` 停止服务。保留数据卷以便下次继续研究。配置变更后可重新创建真实服务。请勿将未加访问控制的工作台直接开放到公网。

### 自行托管

| 模式 | 构建命令 | 站点根目录 | 示例配置 |
| --- | --- | --- | --- |
| Mock | `npm --prefix frontend run build:demo` | `frontend/dist-demo/` | [静态 Nginx](frontend/nginx.conf) |
| 真实 | `npm --prefix frontend run build` | `frontend/dist/` | [带 API 反向代理的 Nginx](frontend/nginx-live.conf) |

- 先运行 `npm --prefix frontend ci`。只发布对应产物目录，保留全部 `assets/` 文件。使用 HTTP 服务打开，前端路由需要回退到 `index.html`，找不到的资源或 API 应返回错误。
- 真实版还要单独运行后端。非容器环境将示例中的 `backend:8600` 替换为实际后端地址。每个状态目录仅允许一个后端进程。备份前先等待任务完成并停止写入。
- 公网部署需配置 HTTPS 和访问控制，同时保护网页与 API。仓库也提供 [Cloudflare Workers、私有通道与口令网关](cloudflare/README.md) 的可选部署方式。

## 四、数据与隐私

| 位置 | 内容 |
| --- | --- |
| `frontend/src/mock/data/` | 已保存的演示快照，含 4,541 篇企业新闻、59 份专题资料、10,277 条历史有效事件提及、40,051 个节点和 117,924 条关系。较大的图谱、处理记录、复审及证据按需加载。 |
| `data/corpus/` | 真实模式的起始语料，共 30 家企业，每家 15 篇，合计 450 篇。清单含相对文件名和校验值。 |
| `data/state/` | 真实模式运行后创建的本地状态。新解压的工作台从空库开始，无需导入 Mock 报告。 |
| `scripts/` | 语料整理、快照导出和校验工具。运行演示无需重新导出快照。 |

密钥只保存在后端环境或本地 `.env`。不要提交运行库、模型缓存、日志、上传资料、隧道令牌、登录配置和 `.intelligence.local/`。导出新快照前请复查授权范围和文本中的个人信息。公开报道可能提及企业和公众人物，模拟角色的发言不代表当事人的观点。

## 五、检查与排错

完成依赖安装后，可在根目录运行以下离线检查。后端测试使用临时数据库和模拟的判定响应。

```sh
npm --prefix frontend test
node --test cloudflare/worker.test.mjs
backend/.venv/bin/python -m unittest discover -s backend/tests -v
backend/.venv/bin/python scripts/check_demo_report.py
backend/.venv/bin/python scripts/check_console.py --demo-only
```

在 Git 工作区运行 `python3 scripts/check_release.py` 可检查暂存区。检查下载包时运行 `python3 scripts/check_release.py --zip ../Intelligence-main.zip`。脚本会解压检查四份 Mock 数据，核对语料校验值并标记常见敏感信息。自动检查不能替代人工复核。

| 现象 | 处理办法 |
| --- | --- |
| 页面没有显示 Mock 演示 | 检查是否使用了 `dev:demo` 或 `preview:demo`，以及是否打开了 3100 端口。 |
| 刷新报告后出现 404，或图谱一直加载 | 核对路由回退配置、四个 `.gz` 文件和资源响应内容。请勿双击打开 `index.html`。 |
| 真实页提示未连接 | 检查后端健康接口与同源代理。如果后端启动失败，确认状态目录可写且没有被其他实例占用。 |
| 无法开始推演 | 确认生成服务三项配置齐全，关闭仅缓存模式，重启后端。图谱还需有可用的入库证据。 |
| 想换一批企业资料 | 使用 `scripts/select_corpus.py --help` 了解格式，先导出到新目录并配置 `MI_CORPUS_DIR`，避免覆盖随包样例。 |

## 许可证

项目原创代码和文档使用 [MIT License](LICENSE)。第三方依赖、新闻原文、摘录、商标等仍由相应权利人保有权利。使用或分发这些材料时请遵守其各自的授权条件。
