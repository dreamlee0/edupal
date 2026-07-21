import httpx
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import settings
from app.models.conversation import Conversation, Message
from app.services.agent_router import agent_router


class ChatService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def send_message(self, user_id: str, content: str, conversation_id: str | None, agent_type: str = "auto") -> dict:
        if conversation_id:
            result = await self.db.execute(
                select(Conversation).where(Conversation.id == conversation_id, Conversation.user_id == user_id)
            )
            conversation = result.scalar_one_or_none()
            if not conversation:
                raise ValueError("会话不存在")
        else:
            resolved_type = agent_router.classify_intent(content) if agent_type == "auto" else agent_type
            conversation = Conversation(user_id=user_id, agent_type=resolved_type, title=content[:50])
            self.db.add(conversation)
            await self.db.flush()

        user_message = Message(conversation_id=conversation.id, role="user", content=content)
        self.db.add(user_message)
        await self.db.flush()

        history = await self._get_history(conversation.id)
        system_prompt = agent_router.get_system_prompt(conversation.agent_type)
        ai_reply = await self._call_openai(system_prompt, history)

        assistant_message = Message(
            conversation_id=conversation.id, role="assistant", content=ai_reply, agent_type=conversation.agent_type
        )
        self.db.add(assistant_message)
        await self.db.flush()

        return {
            "conversation_id": conversation.id,
            "message_id": assistant_message.id,
            "content": ai_reply,
            "agent_type": conversation.agent_type,
        }

    async def _get_history(self, conversation_id: str, limit: int = 20) -> list[dict]:
        result = await self.db.execute(
            select(Message)
            .where(Message.conversation_id == conversation_id)
            .order_by(Message.created_at.desc())
            .limit(limit)
        )
        messages = list(reversed(result.scalars().all()))
        return [{"role": m.role, "content": m.content} for m in messages]

    async def _call_openai(self, system_prompt: str, history: list[dict]) -> str:
        messages = [{"role": "system", "content": system_prompt}] + history
        async with httpx.AsyncClient(timeout=60) as client:
            response = await client.post(
                "https://api.openai.com/v1/chat/completions",
                headers={"Authorization": f"Bearer {settings.OPENAI_API_KEY}", "Content-Type": "application/json"},
                json={"model": settings.OPENAI_MODEL, "messages": messages, "temperature": 0.7, "max_tokens": 2048},
            )
            if response.status_code != 200:
                return "抱歉，AI服务暂时不可用，请稍后再试。"
            return response.json()["choices"][0]["message"]["content"]

    async def get_conversations(self, user_id: str) -> list[dict]:
        result = await self.db.execute(
            select(Conversation, func.count(Message.id).label("message_count"))
            .outerjoin(Message, Message.conversation_id == Conversation.id)
            .where(Conversation.user_id == user_id)
            .group_by(Conversation.id)
            .order_by(Conversation.updated_at.desc())
        )
        conversations = []
        for conv, count in result.all():
            conversations.append({
                "id": conv.id, "title": conv.title, "agent_type": conv.agent_type,
                "subject": conv.subject, "created_at": conv.created_at,
                "updated_at": conv.updated_at, "message_count": count,
            })
        return conversations

    async def get_messages(self, conversation_id: str, user_id: str) -> list[Message]:
        result = await self.db.execute(
            select(Conversation).where(Conversation.id == conversation_id, Conversation.user_id == user_id)
        )
        if not result.scalar_one_or_none():
            raise ValueError("会话不存在")
        result = await self.db.execute(
            select(Message).where(Message.conversation_id == conversation_id).order_by(Message.created_at)
        )
        return list(result.scalars().all())

    async def delete_conversation(self, conversation_id: str, user_id: str) -> bool:
        result = await self.db.execute(
            select(Conversation).where(Conversation.id == conversation_id, Conversation.user_id == user_id)
        )
        conv = result.scalar_one_or_none()
        if not conv:
            return False
        await self.db.delete(conv)
        return True
