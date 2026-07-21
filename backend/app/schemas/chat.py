import uuid
from datetime import datetime
from pydantic import BaseModel


class ChatRequest(BaseModel):
    message: str
    conversation_id: str | None = None
    agent_type: str = "auto"


class ChatResponse(BaseModel):
    conversation_id: str
    message_id: str
    content: str
    agent_type: str


class MessageResponse(BaseModel):
    id: str
    role: str
    content: str
    agent_type: str | None
    created_at: datetime

    model_config = {"from_attributes": True}


class ConversationCreate(BaseModel):
    title: str = "新对话"
    agent_type: str = "tutor"
    subject: str | None = None


class ConversationResponse(BaseModel):
    id: str
    title: str
    agent_type: str
    subject: str | None
    created_at: datetime
    updated_at: datetime
    message_count: int = 0

    model_config = {"from_attributes": True}
