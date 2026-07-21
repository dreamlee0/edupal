# 🎓 EduPal - 智能学伴助手

<div align="center">

![EduPal](https://img.shields.io/badge/EduPal-v1.0-blue)
![Python](https://img.shields.io/badge/Python-3.11+-green)
![React](https://img.shields.io/badge/React-18-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

**基于多智能体协作的个性化教育AI学伴系统**

</div>

---

## 📸 项目预览

### 🏠 首页展示

<div align="center">
  <img src="images/homepage.png" alt="EduPal 首页" width="800"/>
</div>

### 💬 AI对话界面

<div align="center">
  <img src="images/chat.png" alt="AI对话界面" width="800"/>
</div>

---

## ✨ 核心功能

| 功能 | 描述 |
|------|------|
| 🎯 **个性化学习** | 根据学生水平和进度定制学习路径 |
| 📚 **1V1辅导** | 多学科一对一智能辅导 |
| 🤝 **多智能体协作** | 7个AI智能体分工协作 |
| 💬 **陪伴式学习** | 像朋友一样陪伴学生学习 |
| 🎯 **考研辅导** | 考研数学/英语/政治专业辅导 |
| 🏢 **考公指导** | 行测/申论/面试全方位备考 |
| 📚 **专升本** | 专升本全科辅导 |

## 🏗️ 技术架构

```
┌─────────────────────────────────────────┐
│              Frontend (React)            │
│  React 18 + TypeScript + Tailwind CSS   │
└──────────────┬──────────────────────────┘
               │ HTTP / WebSocket
┌──────────────▼──────────────────────────┐
│            Backend (FastAPI)             │
│  ┌─────────┐ ┌──────────┐ ┌──────────┐ │
│  │ Tutor   │ │ Planner  │ │Assessor  │ │
│  │ Agent   │ │ Agent    │ │ Agent    │ │
│  └─────────┘ └──────────┘ └──────────┘ │
│  ┌─────────┐ ┌──────────┐ ┌──────────┐ │
│  │ Kaoyan  │ │ Kaogong  │ │Zhuansheng│ │
│  │ Agent   │ │ Agent    │ │ Agent    │ │
│  └─────────┘ └──────────┘ └──────────┘ │
│  ┌─────────────────────────────────────┐│
│  │        Companion Agent              ││
│  └─────────────────────────────────────┘│
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│     SQLite (开发)    │      Redis       │
│   (数据持久化)       │   (缓存/会话)    │
└─────────────────────────────────────────┘
```

## 🛠️ 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | React 18, TypeScript, Vite, Tailwind CSS |
| 后端 | Python FastAPI, SQLAlchemy (async), Pydantic |
| AI | OpenAI API, 多智能体路由系统 |
| 数据库 | SQLite (开发) / PostgreSQL (生产), Redis |
| 部署 | Docker, Docker Compose |

## 🚀 快速开始

### 方式一：本地开发（推荐）

```bash
# 克隆项目
git clone https://github.com/dreamlee0/edupal.git
cd edupal

# 后端
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# 前端（新终端）
cd frontend
npm install
npm run dev
```

访问：http://localhost:5173

### 方式二：Docker 部署

```bash
# 配置环境变量
cp .env.example .env
# 编辑 .env 填入你的 OPENAI_API_KEY

# 一键启动
docker-compose up -d

# 访问
# 前端: http://localhost:3000
# 后端: http://localhost:8000
# API文档: http://localhost:8000/docs
```

## 📁 项目结构

```
edupal/
├── backend/                    # 后端服务
│   ├── app/
│   │   ├── api/               # API路由
│   │   ├── models/            # 数据模型
│   │   ├── schemas/           # Pydantic模型
│   │   ├── services/          # 业务逻辑
│   │   ├── agents/            # AI智能体
│   │   ├── config.py          # 配置
│   │   ├── database.py        # 数据库连接
│   │   └── main.py            # 应用入口
│   ├── alembic/               # 数据库迁移
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/                   # 前端应用
│   ├── src/
│   │   ├── components/        # 组件
│   │   │   ├── chat/          # 聊天组件
│   │   │   ├── common/        # 通用组件
│   │   │   ├── layout/        # 布局组件
│   │   │   └── learning/      # 学习组件
│   │   ├── pages/             # 页面
│   │   ├── services/          # API服务
│   │   ├── hooks/             # 自定义Hook
│   │   ├── context/           # React Context
│   │   └── types/             # TypeScript类型
│   ├── package.json
│   └── Dockerfile
├── images/                     # 项目截图
├── docker-compose.yml
├── .env.example
├── Makefile
└── README.md
```

## 📡 API 接口

### 认证
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `GET /api/auth/me` - 获取当前用户

### 聊天
- `POST /api/chat/send` - 发送消息
- `GET /api/chat/conversations` - 会话列表
- `GET /api/chat/conversations/{id}/messages` - 消息历史
- `WS /api/chat/ws/{conversation_id}` - WebSocket流式响应

### 学习
- `GET /api/learning/paths` - 学习路径列表
- `POST /api/learning/paths` - 创建学习路径
- `GET /api/learning/dashboard` - 学习看板
- `GET /api/learning/profile` - 学习档案

## 🤖 智能体系统（7个）

| 智能体 | 角色 | 能力 |
|--------|------|------|
| 🧮 **智慧老师** | K12学科导师 | 数学/语文/英语/理综/文综辅导 |
| 📋 **规划达人** | 学习规划师 | 制定个性化学习计划 |
| 📝 **测评专家** | 评估师 | 生成测验，评估知识掌握度 |
| 💕 **学伴小助手** | 学习伙伴 | 陪伴式学习，情感支持 |
| 🎯 **考研导师** | 考研辅导专家 | 考研数学/英语/政治辅导 |
| 🏢 **考公顾问** | 公务员考试顾问 | 行测/申论/面试指导 |
| 📚 **专升本助手** | 专升本辅导 | 专升本全科辅导 |

## 📚 支持学科

### K12教育
数学、语文、英语、物理、化学、生物、历史、地理、政治

### 考研辅导
考研数学（高数/线代/概率论）、考研英语、考研政治

### 公务员考试
行政职业能力测验、申论、面试技巧

### 专升本
专升本英语、专升本数学、专业课

## 👨‍🎓 支持学历

小学、初中、高中、中专、大专、本科、硕士研究生、博士研究生、在职人员

## 📄 License

MIT License © 2024 EduPal Team
