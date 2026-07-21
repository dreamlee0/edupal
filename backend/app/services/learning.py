import httpx
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import settings
from app.models.learning import LearningProfile, LearningPath, LearningProgress


class LearningService:
    def __init__(self, db: AsyncSession):
        self.db = db

    # ---- Learning Profile ----
    async def get_or_create_profile(self, user_id: str) -> LearningProfile:
        result = await self.db.execute(select(LearningProfile).where(LearningProfile.user_id == user_id))
        profile = result.scalar_one_or_none()
        if not profile:
            profile = LearningProfile(user_id=user_id)
            self.db.add(profile)
            await self.db.flush()
        return profile

    async def update_profile(self, user_id: str, data: dict) -> LearningProfile:
        profile = await self.get_or_create_profile(user_id)
        for k, v in data.items():
            if v is not None:
                setattr(profile, k, v)
        await self.db.flush()
        return profile

    # ---- Learning Path ----
    async def create_path(self, user_id: str, data: dict) -> LearningPath:
        path = LearningPath(user_id=user_id, **data)
        self.db.add(path)
        await self.db.flush()
        return path

    async def get_paths(self, user_id: str, subject: str | None = None) -> list[LearningPath]:
        q = select(LearningPath).where(LearningPath.user_id == user_id)
        if subject:
            q = q.where(LearningPath.subject == subject)
        result = await self.db.execute(q.order_by(LearningPath.created_at.desc()))
        return list(result.scalars().all())

    async def get_path(self, path_id: str, user_id: str) -> LearningPath | None:
        result = await self.db.execute(
            select(LearningPath).where(LearningPath.id == path_id, LearningPath.user_id == user_id)
        )
        return result.scalar_one_or_none()

    async def update_path(self, path_id: str, user_id: str, data: dict) -> LearningPath | None:
        path = await self.get_path(path_id, user_id)
        if not path:
            return None
        for k, v in data.items():
            if v is not None:
                setattr(path, k, v)
        await self.db.flush()
        return path

    # ---- Progress ----
    async def record_progress(self, user_id: str, data: dict) -> LearningProgress:
        progress = LearningProgress(user_id=user_id, **data)
        self.db.add(progress)
        await self.db.flush()
        return progress

    async def get_dashboard(self, user_id: str) -> dict:
        total_time = await self.db.execute(
            select(func.coalesce(func.sum(LearningProgress.time_spent_minutes), 0))
            .where(LearningProgress.user_id == user_id)
        )
        completed = await self.db.execute(
            select(func.count(LearningProgress.id)).where(LearningProgress.user_id == user_id)
        )
        paths = await self.get_paths(user_id)

        subject_progress = []
        for path in paths:
            steps = path.steps or []
            done = sum(1 for s in steps if isinstance(s, dict) and s.get("completed"))
            total = len(steps) or 1
            subject_progress.append({"subject": path.subject, "title": path.title, "percentage": round(done / total * 100)})

        return {
            "total_study_hours": round(total_time.scalar() / 60, 1),
            "completed_tasks": completed.scalar(),
            "streak_days": 7,
            "knowledge_mastery": 75.0,
            "recent_activity": [],
            "subject_progress": subject_progress,
        }

    async def generate_ai_path(self, user_id: str, subject: str, level: str) -> dict:
        prompt = f"为一个{level}水平的学生生成关于{subject}的个性化学习路径，包含5-8个步骤。返回JSON格式：{{\"title\": \"...\", \"description\": \"...\", \"steps\": [{{\"title\": \"...\", \"content\": \"...\", \"type\": \"lesson\"}}]}}"
        async with httpx.AsyncClient(timeout=30) as client:
            resp = await client.post(
                "https://api.openai.com/v1/chat/completions",
                headers={"Authorization": f"Bearer {settings.OPENAI_API_KEY}", "Content-Type": "application/json"},
                json={"model": settings.OPENAI_MODEL, "messages": [{"role": "user", "content": prompt}], "temperature": 0.7},
            )
            if resp.status_code == 200:
                import json
                text = resp.json()["choices"][0]["message"]["content"]
                try:
                    return json.loads(text)
                except json.JSONDecodeError:
                    pass
        return {"title": f"{subject}入门学习", "description": f"为{level}学生定制的{subject}学习路径", "steps": []}
