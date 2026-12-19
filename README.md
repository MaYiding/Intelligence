# MiroFish Intelligence

中文情报控制台。它把 MiroFish 的黑色控制台交互接到可重放的情报流水线，真实模式与演示模式共用一套 Vue 界面。

## 两种模式

- **真实模式**是默认模式。首页选择企业语料或上传材料，后端按事件抽取、事件合并、信息抽取、入库判定、情报网络图的顺序处理。每个阶段按输入指纹复用已有产物，新增资料只计算受影响的条目。
- **演示模式**完全读取前端内置数据，不连接后端和模型。它用于展示控制台和图谱交互，不代表真实模式已经产生了结果。

## 配置

复制 `.env.sample` 为根目录 `.env`，填写 `JEV_API_KEY`。Jev 负责事件边界、合并、实体与关系保留、入库判定。生成模型用于关系候选、模拟发言、报告和追问，填齐 `GEN_API_KEY`、`GEN_BASE_URL`、`GEN_MODEL` 后启用。密钥只放 `.env`，不要放 `VITE_` 变量。

`.env.demo` 将 `VITE_API_MODE` 设为 `mock`。真实模式和演示模式都会走 `/console` 控制台，根路径也会回到控制台。

## 启动

```bash
# 后端
uv sync --project backend --python 3.12
backend/.venv/bin/mirofish-intel --port 8600

# 前端开发服务
cd frontend
npm install
npm run dev          # 真实模式，http://127.0.0.1:3100/console
npm run dev:demo     # 演示模式
```

生产静态产物由后端或 Nginx 托管。构建真实版使用 `npm run build`，构建演示版使用 `npm run build:demo`。

## 数据与重放

初始语料是 `data/corpus` 中 30 家企业、每家 15 篇资料，共 450 篇。语料清单记录文件 SHA-256。运行数据库、模型缓存、用量账本和原文上传内容放在 `MI_STATE_DIR`，不提交 Git。运行记录带语料、配置和代码指纹，可从界面项目状态和用量接口核对复用情况。

生成模型未配置时，情报入库仍可使用「规则出候选 + Jev 判定」。模拟、报告和追问会明确返回配置缺失，而不会伪造结果。

## 接口

后端前缀为 `/api/v1`。主要入口包括 `GET /health`、`GET /intel/corpus/companies`、`POST /intel/projects`、`GET /intel/projects/{id}`、`GET /graph/data/{id}`、`POST /simulation/create`、`POST /simulation/start`、`POST /report/generate` 和 `POST /report/chat`。
