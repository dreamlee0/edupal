from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    # SQLite for local development (no PostgreSQL needed)
    # For production, switch to: postgresql+asyncpg://user:pass@host:5432/db
    DATABASE_URL: str = "sqlite+aiosqlite:///./edupal.db"
    REDIS_URL: str = "redis://localhost:6379/0"

    OPENAI_API_KEY: str = ""
    OPENAI_MODEL: str = "gpt-4o-mini"

    SECRET_KEY: str = "change-this-in-production"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440

    CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:5173"]

    APP_NAME: str = "EduPal"
    APP_ENV: str = "development"
    APP_DEBUG: bool = True

    # Use in-memory Redis for development (optional, can be disabled)
    USE_REDIS: bool = False

    model_config = {"env_file": ".env", "extra": "ignore"}


settings = Settings()
