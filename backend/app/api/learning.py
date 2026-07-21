from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.user import User
from app.schemas.learning import (
    LearningPathCreate, LearningPathResponse, LearningProgressCreate,
    LearningProgressResponse, LearningProfileCreate, LearningProfileResponse,
    DashboardResponse,
)
from app.services.auth import get_current_user
from app.services.learning import LearningService

router = APIRouter(prefix="/api/learning", tags=["学习"])


@router.get("/profile", response_model=LearningProfileResponse)
async def get_profile(user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    svc = LearningService(db)
    return await svc.get_or_create_profile(user.id)


@router.put("/profile", response_model=LearningProfileResponse)
async def update_profile(data: LearningProfileCreate, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    svc = LearningService(db)
    return await svc.update_profile(user.id, data.model_dump())


@router.post("/paths", response_model=LearningPathResponse)
async def create_path(data: LearningPathCreate, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    svc = LearningService(db)
    return await svc.create_path(user.id, data.model_dump())


@router.get("/paths", response_model=list[LearningPathResponse])
async def list_paths(subject: str | None = None, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    svc = LearningService(db)
    return await svc.get_paths(user.id, subject)


@router.get("/paths/{path_id}", response_model=LearningPathResponse)
async def get_path(path_id: str, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    svc = LearningService(db)
    path = await svc.get_path(path_id, user.id)
    if not path:
        raise HTTPException(status_code=404, detail="学习路径不存在")
    return path


@router.put("/paths/{path_id}", response_model=LearningPathResponse)
async def update_path(path_id: str, data: LearningPathCreate, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    svc = LearningService(db)
    path = await svc.update_path(path_id, user.id, data.model_dump(exclude_unset=True))
    if not path:
        raise HTTPException(status_code=404, detail="学习路径不存在")
    return path


@router.post("/progress", response_model=LearningProgressResponse)
async def record_progress(data: LearningProgressCreate, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    svc = LearningService(db)
    return await svc.record_progress(user.id, data.model_dump())


@router.get("/dashboard")
async def get_dashboard(user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    svc = LearningService(db)
    return await svc.get_dashboard(user.id)


@router.post("/generate-path")
async def generate_ai_path(subject: str, level: str, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    svc = LearningService(db)
    return await svc.generate_ai_path(user.id, subject, level)
