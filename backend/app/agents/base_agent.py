from abc import ABC, abstractmethod

import httpx

from app.config import settings


class BaseAgent(ABC):
    """AI智能体基类，所有智能体继承此类。"""

    name: str = "BaseAgent"
    model: str = settings.OPENAI_MODEL
    temperature: float = 0.7

    def __init__(self):
        self.system_prompt = self._build_system_prompt()

    @abstractmethod
    def _build_system_prompt(self) -> str:
        pass

    async def process_message(self, user_message: str, history: list[dict]) -> str:
        messages = [{"role": "system", "content": self.system_prompt}] + history + [{"role": "user", "content": user_message}]
        return await self._call_llm(messages)

    async def _call_llm(self, messages: list[dict]) -> str:
        async with httpx.AsyncClient(timeout=60) as client:
            resp = await client.post(
                "https://api.openai.com/v1/chat/completions",
                headers={"Authorization": f"Bearer {settings.OPENAI_API_KEY}", "Content-Type": "application/json"},
                json={"model": self.model, "messages": messages, "temperature": self.temperature, "max_tokens": 2048},
            )
            if resp.status_code != 200:
                return f"抱歉，{self.name}暂时无法响应，请稍后再试。"
            return resp.json()["choices"][0]["message"]["content"]
