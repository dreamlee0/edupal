.PHONY: setup dev build test lint db-migrate docker-up docker-down clean

# 本地开发环境搭建
setup:
	cd backend && python -m venv venv && pip install -r requirements.txt
	cd frontend && npm install

# 启动后端开发服务器
dev-backend:
	cd backend && uvicorn app.main:app --reload --port 8000

# 启动前端开发服务器
dev-frontend:
	cd frontend && npm run dev

# 启动所有开发服务
dev:
	cd backend && uvicorn app.main:app --reload --port 8000 &
	cd frontend && npm run dev

# 构建前端
build:
	cd frontend && npm run build

# 运行测试
test:
	cd backend && pytest
	cd frontend && npm test

# 代码检查
lint:
	cd frontend && npm run lint

# 数据库迁移
db-migrate:
	cd backend && alembic revision --autogenerate -m "$(msg)"
	cd backend && alembic upgrade head

# Docker 启动
docker-up:
	docker-compose up -d

# Docker 停止
docker-down:
	docker-compose down

# 清理
clean:
	rm -rf backend/venv frontend/node_modules frontend/dist
	find . -type d -name __pycache__ -exec rm -rf {} +
