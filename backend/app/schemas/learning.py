import uuid
from datetime import datetime
from pydantic import BaseModel


class LearningProfileCreate(BaseModel):
    subjects: list[str] = []
    current_level: dict = {}
    learning_goals: list[str] = []
    preferred_style: str = "visual"
    difficulty_preference: str = "medium"


class LearningProfileResponse(BaseModel):
    id: str
    user_id: str
    subjects: list[str] | None
    current_level: dict | None
    learning_goals: list[str] | None
    preferred_style: str
    difficulty_preference: str
    updated_at: datetime

    model_config = {"from_attributes": True}


class LearningPathCreate(BaseModel):
    subject: str
    title: str
    description: str | None = None
    steps: list[dict] = []


class LearningPathResponse(BaseModel):
    id: str
    user_id: str
    subject: str
    title: str
    description: str | None
    steps: list[dict]
    current_step: int
    status: str
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class LearningProgressCreate(BaseModel):
    path_id: str
    step_id: str
    score: int | None = None
    time_spent_minutes: int = 0
    notes: str | None = None


class LearningProgressResponse(BaseModel):
    id: str
    user_id: str
    path_id: str
    step_id: str
    score: int | None
    time_spent_minutes: int
    completed_at: datetime
    notes: str | None

    model_config = {"from_attributes": True}


class DashboardResponse(BaseModel):
    total_study_hours: float
    completed_tasks: int
    streak_days: int
    knowledge_mastery: float
    recent_activity: list[dict]
    subject_progress: list[dict]
