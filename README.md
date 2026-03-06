# 虚话 ECHO — Demo 项目

> **AI 驱动的社交应用 MVP 演示版本**

## 📖 项目简介

《虚话 ECHO》是一款 AI 原生社交应用 Demo，核心理念是：**AI 分身代理 + 真人无缝接管**。

- 🤖 **AI 代理模式**：您的 AI 分身（极光初号机）自动监控并回复社交消息
- 🧑 **真人接管模式**：您可以随时一键切换，直接掌控对话
- 🌌 **星云漫游**：AI 自动在社交广场中寻找高匹配度的新朋友
- 🎨 **双生色系**：暖橘（真人）配冷蓝紫（AI），视觉上即时传达交互状态

---

## 🚀 一键启动

### 前置要求

| 工具 | 版本要求 |
|------|---------|
| Python | 3.10+ |
| uv (Python 包管理) | 最新版 |
| Node.js | 18+ |
| npm | 9+ |

### 首次初始化（只需执行一次）

```powershell
# 安装后端依赖
cd d:\AI\echo-demo\backend
uv sync

# 安装前端依赖
cd d:\AI\echo-demo\frontend
npm install
```

### 配置 DeepSeek API（可选，用于真实 AI 对话）

编辑 `backend/.env`：

```env
OPENAI_API_KEY=sk-your_deepseek_key_here
OPENAI_API_BASE=https://api.deepseek.com/v1
```

### 启动

```powershell
# 方法一：一键脚本（推荐）
cd d:\AI\echo-demo
.\start.ps1

# 方法二：手动分别启动
# 后端（端口 8000）
cd d:\AI\echo-demo\backend
.venv\Scripts\python.exe -m uvicorn main:app --reload --port 8000

# 前端（端口 5175）
cd d:\AI\echo-demo\frontend
npm run dev
```

打开浏览器访问：**http://localhost:5175**

---

## 📐 技术架构

```
echo-demo/
├── backend/              # Python FastAPI 后端
│   ├── main.py           # 核心 API（聊天、接管、Persona 初始化）
│   ├── .env              # 环境变量（DeepSeek API Key 等）
│   └── pyproject.toml    # uv 依赖配置
│
├── frontend/             # React + Vite 前端
│   ├── src/
│   │   ├── App.tsx              # 应用主入口（路由）
│   │   └── components/
│   │       ├── Sidebar.tsx      # 左侧导航栏
│   │       ├── ChatView.tsx     # 聊天界面（含接管按钮）
│   │       ├── StatsPanel.tsx   # 右侧分身状态大屏
│   │       ├── DashboardView.tsx# 数据概览页
│   │       ├── NebulaView.tsx   # 星云漫游页
│   │       ├── NetworkView.tsx  # 关系网谱页
│   │       └── SettingsView.tsx # 分身唤醒室（设置页）
│   ├── tailwind.config.js
│   └── vite.config.ts
│
├── DEMO_ROADMAP.md       # 开发演进路线图
├── start.ps1             # 一键启动脚本
└── stop.ps1              # 一键停止脚本
```

### 技术栈

| 层 | 技术 |
|----|------|
| 前端框架 | React 18 + TypeScript + Vite |
| UI 样式 | Tailwind CSS v3 + 自定义 glassmorphism |
| 动效 | Framer Motion |
| 后端框架 | FastAPI (Python) |
| 包管理 | uv (后端) / npm (前端) |
| LLM 接入 | httpx + OpenAI 兼容接口（默认 DeepSeek） |

---

## 🎯 功能模块

| 模块 | 状态 | 说明 |
|------|------|------|
| 聊天 + AI 代理 | ✅ 完成 | AI 自动回复，接管切换 |
| 数据概览 Dashboard | ✅ 完成 | 自治率、统计卡片、活动日志 |
| 星云漫游 Nebula | ✅ 完成 | 社区内容流、匹配度排序 |
| 关系网谱 Network | ✅ 完成 | 联系人 AI/真人状态展示 |
| 分身设置 Settings | ✅ 完成 | Persona 名称与标签编辑 |
| DeepSeek 真实对话 | 🔄 待接入 | 填入 API Key 即可启用 |

---

## 🔑 API 接口

后端运行后，访问 **http://localhost:8000/docs** 查看完整 Swagger 文档。

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/` | 服务健康检查 |
| GET | `/chat/messages` | 获取消息列表 |
| POST | `/chat/messages` | 发送消息（触发 AI 回复） |
| POST | `/chat/takeover` | 切换接管模式 |
| POST | `/profile/persona/init` | 更新 Persona 设定 |

---

## 📅 开发进度

详见 [DEMO_ROADMAP.md](./DEMO_ROADMAP.md)

---

*MVP v1.1 — 本地演示站*
