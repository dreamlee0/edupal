from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import engine, Base
from app.api import auth, chat, learning

# Redis is optional for development
redis_client = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    global redis_client

    # Try to connect to Redis if enabled
    if settings.USE_REDIS:
        try:
            import redis.asyncio as aioredis
            redis_client = aioredis.from_url(settings.REDIS_URL, decode_responses=True)
        except Exception:
            print("Warning: Redis not available, running without cache")

    # Create database tables
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    yield

    # Cleanup
    if redis_client:
        await redis_client.close()
    await engine.dispose()


app = FastAPI(title=settings.APP_NAME, version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(chat.router)
app.include_router(learning.router)


@app.get("/api/health")
async def health():
    return {"status": "ok", "app": settings.APP_NAME, "database": "sqlite"}
