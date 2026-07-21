from fastapi import APIRouter, Depends, HTTPException, WebSocket, WebSocketDisconnect
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.user import User
from app.schemas.chat import ChatRequest, ChatResponse, ConversationCreate, ConversationResponse, MessageResponse
from app.services.auth import get_current_user
from app.services.chat import ChatService

router = APIRouter(prefix="/api/chat", tags=["聊天"])


@router.post("/send", response_model=ChatResponse)
async def send_message(data: ChatRequest, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    svc = ChatService(db)
    try:
        result = await svc.send_message(user.id, data.message, data.conversation_id, data.agent_type)
        return ChatResponse(**result)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.get("/conversations", response_model=list[ConversationResponse])
async def list_conversations(user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    svc = ChatService(db)
    return await svc.get_conversations(user.id)


@router.get("/conversations/{conversation_id}/messages", response_model=list[MessageResponse])
async def get_messages(conversation_id: str, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    svc = ChatService(db)
    try:
        msgs = await svc.get_messages(conversation_id, user.id)
        return msgs
    except ValueError:
        raise HTTPException(status_code=404, detail="会话不存在")


@router.delete("/conversations/{conversation_id}")
async def delete_conversation(conversation_id: str, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    svc = ChatService(db)
    deleted = await svc.delete_conversation(conversation_id, user.id)
    if not deleted:
        raise HTTPException(status_code=404, detail="会话不存在")
    return {"ok": True}


class ConnectionManager:
    """WebSocket连接管理器"""
    def __init__(self):
        self.active_connections: dict[str, list[WebSocket]] = {}

    async def connect(self, websocket: WebSocket, conversation_id: str):
        await websocket.accept()
        if conversation_id not in self.active_connections:
            self.active_connections[conversation_id] = []
        self.active_connections[conversation_id].append(websocket)

    def disconnect(self, websocket: WebSocket, conversation_id: str):
        if conversation_id in self.active_connections:
            self.active_connections[conversation_id].remove(websocket)

    async def send_message(self, message: dict, conversation_id: str):
        if conversation_id in self.active_connections:
            for connection in self.active_connections[conversation_id]:
                await connection.send_json(message)


manager = ConnectionManager()


@router.websocket("/ws/{conversation_id}")
async def websocket_endpoint(websocket: WebSocket, conversation_id: str):
    await manager.connect(websocket, conversation_id)
    try:
        while True:
            data = await websocket.receive_json()
            await websocket.send_json({
                "type": "typing",
                "conversation_id": conversation_id
            })
            # 这里可以添加流式响应逻辑
            await websocket.send_json({
                "type": "message",
                "conversation_id": conversation_id,
                "content": data.get("content", ""),
                "agent_type": data.get("agent_type", "companion")
            })
    except WebSocketDisconnect:
        manager.disconnect(websocket, conversation_id)
