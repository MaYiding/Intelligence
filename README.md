# 情报推演

中文情报推演控制台，提供已入库情报的图谱、角色推演、报告和追问。

## 两种模式

- **真实模式**从已入库的情报图谱开始。生成模型根据原文拟定议题和角色，生成每轮发言、报告、多轮问答和多角色问卷。每次新推演独立保存，固定同一图谱快照，图谱已有产物直接复用。
- **演示模式**复用企业 AI 业务价值案例的完整快照。浏览器本地逐步回放资料登记、事件抽取与合并、信息抽取、知识入库判定、历史复审、建图和环境搭建。4 轮推演包含 240 条角色发言和 96 篇机构报道，两路频道交替更新。8 章报告可回看检索、撰写和复核过程，引用可回查原文。演示问答和问卷使用预录结果，全程不请求后端。

两种模式的企业图谱都默认打开「扩展」视图，展示 1,200 个节点。切换「全量」可查看全部节点和关系。在图上或企业名称上滚轮缩放，拖动平移，点击「适应」回到总览。点击节点或关系标签可查看详情和对应的原文。

## 配置

复制 `.env.sample` 为根目录 `.env`，填写判定服务和生成服务的凭据。判定服务负责事件边界、事件合并和入库判定，生成服务负责信息抽取候选、模拟发言、报告和追问。入库阶段保留实体、关系、时间和指标的可查中间记录，填齐 `GEN_API_KEY`、`GEN_BASE_URL`、`GEN_MODEL` 后启用。接入支持 `reasoning_effort` 的服务时，可在 `.env` 设置 `GEN_REASONING_EFFORT`，例如 `none`。服务支持 JSON 模式时可设 `GEN_JSON_MODE=1`。密钥只放 `.env`，不要放 `VITE_` 变量。

`.env.demo` 将 `VITE_API_MODE` 设为 `mock`。真实模式和演示模式都会走 `/console` 控制台，根路径也会回到控制台。

## 启动

```bash
# 后端
uv sync --project backend --python 3.12
backend/.venv/bin/mirofish-intel --port 8600

# 前端开发服务
cd frontend
npm install
npm run dev          # 真实模式，http://127.0.0.1:3180/console
npm run dev:demo     # Mock 演示，http://127.0.0.1:3100/console
```

生产静态产物可由 Nginx 托管。真实版使用 `npm run build` 和 `npm run preview`，演示版使用 `npm run build:demo` 和 `npm run preview:demo`。预览端口与开发端口相同。

## 数据与重放

仓库自带企业语料。当前全量演示快照包含 30 家企业的 4,541 篇新闻和 59 份专题资料，共 4,600 篇，另有 10,277 条历史有效事件提及。图谱包含 6,594 个入图事件、40,051 个节点和 117,924 条关系边。实际情报库取决于 `MI_CORPUS_DIR` 和已经写入 `MI_STATE_DIR` 的图谱快照。本地数据和凭据由各自配置管理。需要追加资料时进入项目图谱页，或使用项目导入接口。处理过的语料可按输入指纹重放，只有变化影响到的阶段会调用模型。

生成服务未配置时，情报入库仍可使用「规则出候选 + 判定服务判定」。模拟、报告和追问会明确返回配置缺失，而不会伪造结果。

## 接口

后端前缀为 `/api/v1`。主要入口包括 `GET /health`、`GET /intel/corpus/companies`、`POST /intel/projects`、`GET /intel/projects/{id}`、`GET /intel/projects/{id}/trace`、`GET /intel/projects/{id}/review`、`GET /graph/data/{id}`、`POST /simulation/create`、`POST /simulation/start`、`POST /report/generate` 和 `POST /report/{id}/questions`。

## 回归检查

在项目根目录运行以下命令。前端测试检查图谱布局、关系、频道顺序和 Markdown 渲染。后端单元测试离线核对生成结果校验规则与演示快照。最后一条通过本机 8600 端口读取各资料库当前图谱的最新完成报告，核对发言、频道分布、数字单位和原文对应关系。检查不会启动推演或请求模型。

```bash
npm --prefix frontend test
backend/.venv/bin/python -m unittest discover -s backend/tests -v
backend/.venv/bin/python scripts/check_console.py --check-demo
```

真实库开始新研究后，演示快照可能停留在之前的版本。只验收真实库时可去掉 `--check-demo`。自动核验不判断因果关系，关键结论仍需对照原文语境。
