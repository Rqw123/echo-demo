"""
Echo API — MVP Backend v2.0
=====================================
架构规范:
- 强类型 TypedDict 替代松散 dict
- 统一的 Response Schema
- 规范路由分组（/api/v1/...）
- DeepSeek 优先 LLM 路由
- Server-Sent Events (SSE) 接口（供前端实时订阅）
"""

import os
import time
import asyncio
from typing import List, Optional, TypedDict
from contextlib import asynccontextmanager

import httpx
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass


# ─────────────────────────────────────────────
# Type Definitions
# ─────────────────────────────────────────────

class MessageRecord(TypedDict):
    id: int
    role: str          # "user" | "ai" | "system"
    content: str
    timestamp: float
    source: str        # "human" | "ai" | "system"


class PersonaRecord(TypedDict):
    name: str
    traits: List[str]
    tone: str
    created_at: float


class AppState(TypedDict):
    persona: PersonaRecord
    messages: List[MessageRecord]
    takeover_mode: bool


# ─────────────────────────────────────────────
# In-Memory State (will be replaced by DB later)
# ─────────────────────────────────────────────

state: AppState = {
    "persona": {
        "name": "极光初号机",
        "traits": ["理性乐观", "科幻迷", "慢热"],
        "tone": "温和谦逊",
        "created_at": time.time(),
    },
    "messages": [
        {
            "id": 1,
            "role": "ai",
            "content": (
                "✨ 系统激活中... 极光初号机上线。"
                "您好，我是您的 AI 代理，当前准备就绪，可以帮您回复消息，"
                "或者由您随时【接管】。底层大脑已默认配置为 DeepSeek，"
                "填入 API 密钥后即可进行真正的思维同步。"
            ),
            "timestamp": time.time(),
            "source": "system",
        }
    ],
    "takeover_mode": False,
}

# SSE subscribers (asyncio queues, one per connected client)
_sse_subscribers: List[asyncio.Queue] = []


def _broadcast(event_type: str, payload: dict):
    """向所有 SSE 订阅客户端推送事件."""
    import json
    data = json.dumps({"type": event_type, "data": payload}, ensure_ascii=False)
    dead = []
    for q in _sse_subscribers:
        try:
            q.put_nowait(data)
        except asyncio.QueueFull:
            dead.append(q)
    for q in dead:
        _sse_subscribers.remove(q)


# ─────────────────────────────────────────────
# LLM Helper
# ─────────────────────────────────────────────

async def call_llm(user_input: str, persona: PersonaRecord) -> str:
    api_key = os.getenv("OPENAI_API_KEY", "")
    # Default to DeepSeek; fallback to OpenAI
    api_base = os.getenv("OPENAI_API_BASE", "https://api.deepseek.com/v1")
    llm_model = os.getenv("LLM_MODEL", "deepseek-chat")

    if not api_key or api_key.startswith("your_") or len(api_key) < 10:
        # Graceful mock when no API key is configured
        return (
            f"✨ 模拟回复（未配置 DeepSeek API Key）: 您说「{user_input}」。"
            f"分身 [{persona['name']}] 正在学习您的表达风格..."
        )

    traits_str = "、".join(persona.get("traits", []))
    prompt = (
        f"你是一个名为「{persona['name']}」的 AI 代理分身，"
        f"性格：{traits_str}，说话风格：{persona.get('tone', '自然')}。"
        f"请扮演本人，用一两句话自然地回复对方消息，不要暴露自己是 AI。"
        f"\n\n对方说：{user_input}"
    )

    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            resp = await client.post(
                f"{api_base.rstrip('/')}/chat/completions",
                headers={"Authorization": f"Bearer {api_key}"},
                json={
                    "model": llm_model,
                    "messages": [{"role": "user", "content": prompt}],
                    "temperature": 0.75,
                    "max_tokens": 200,
                },
            )
            resp.raise_for_status()
            return resp.json()["choices"][0]["message"]["content"]
    except httpx.HTTPStatusError as e:
        print(f"[LLM] HTTP Error {e.response.status_code}: {e.response.text}")
        return f"✨ 分身暂时无法连接云端思维库（{e.response.status_code}），请稍后再试。"
    except Exception as e:
        print(f"[LLM] Error: {e}")
        return f"✨ 分身遭遇了一点小波折，请稍后再试。"


# ─────────────────────────────────────────────
# Pydantic Schemas
# ─────────────────────────────────────────────

class PersonaUpdateRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=50)
    traits: List[str] = Field(..., min_length=1)
    tone: str = Field(default="温和自然", max_length=50)


class SendMessageRequest(BaseModel):
    content: str = Field(..., min_length=1)
    role: str = Field(default="user")  # "user" | "ai"


class TakeoverRequest(BaseModel):
    active: bool


# ─────────────────────────────────────────────
# App
# ─────────────────────────────────────────────

app = FastAPI(
    title="Echo API",
    version="2.0.0",
    description="虚话 ECHO MVP 后端 — AI 代理 + 真人接管",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─────────────────────────────────────────────
# Routes
# ─────────────────────────────────────────────

@app.get("/", tags=["System"])
def health_check():
    api_key = os.getenv("OPENAI_API_KEY", "")
    ai_ready = bool(api_key and not api_key.startswith("your_") and len(api_key) > 10)
    return {
        "status": "ok",
        "version": "2.0.0",
        "ai_ready": ai_ready,
        "llm_backend": os.getenv("OPENAI_API_BASE", "https://api.deepseek.com/v1"),
    }


# ── Persona ─────────────────────────────────

@app.get("/api/v1/persona", tags=["Persona"])
def get_persona():
    return {"persona": state["persona"]}


@app.put("/api/v1/persona", tags=["Persona"])
def update_persona(req: PersonaUpdateRequest):
    state["persona"] = {
        "name": req.name,
        "traits": req.traits,
        "tone": req.tone,
        "created_at": time.time(),
    }
    _broadcast("persona_updated", {"persona": state["persona"]})
    return {"status": "success", "persona": state["persona"]}


# Keep old route for backward compat with frontend
@app.post("/profile/persona/init", tags=["Persona"])
def init_persona_compat(req: PersonaUpdateRequest):
    return update_persona(req)


# ── Chat ─────────────────────────────────────

@app.get("/api/v1/chat", tags=["Chat"])
def get_chat_state():
    return {
        "messages": state["messages"],
        "takeover_mode": state["takeover_mode"],
        "persona": state["persona"],
    }


# Keep old route for backward compat
@app.get("/chat/messages", tags=["Chat"])
def get_messages_compat():
    return get_chat_state()


@app.post("/api/v1/chat/messages", tags=["Chat"])
async def send_message(req: SendMessageRequest):
    persona: PersonaRecord = state["persona"]  # type: ignore[assignment]
    msgs: List[MessageRecord] = state["messages"]  # type: ignore[assignment]

    new_id = len(msgs) + 1
    user_msg: MessageRecord = {
        "id": new_id,
        "role": req.role,
        "content": req.content,
        "timestamp": time.time(),
        "source": "human",
    }
    msgs.append(user_msg)
    _broadcast("new_message", user_msg)

    # AI auto-reply when not in takeover mode
    if req.role == "user" and not state["takeover_mode"]:
        ai_text = await call_llm(req.content, persona)
        ai_msg: MessageRecord = {
            "id": new_id + 1,
            "role": "ai",
            "content": ai_text,
            "timestamp": time.time() + 0.5,
            "source": "ai",
        }
        msgs.append(ai_msg)
        _broadcast("new_message", ai_msg)

    return {"status": "success", "message_count": len(msgs)}


# Keep old route for backward compat
@app.post("/chat/messages", tags=["Chat"])
async def post_message_compat(req: SendMessageRequest):
    await send_message(req)
    return {"status": "success", "messages": state["messages"]}


@app.post("/api/v1/chat/takeover", tags=["Chat"])
def set_takeover(req: TakeoverRequest):
    state["takeover_mode"] = req.active
    label = "真人接管 (暖橘)" if req.active else "AI 代理 (冷蓝)"
    sys_msg: MessageRecord = {
        "id": len(state["messages"]) + 1,
        "role": "system",
        "content": f"状态切换: 现已进入 {label} 模式",
        "timestamp": time.time(),
        "source": "system",
    }
    state["messages"].append(sys_msg)
    _broadcast("takeover_changed", {"active": req.active})
    _broadcast("new_message", sys_msg)
    return {"status": "success", "takeover_mode": state["takeover_mode"]}


# Keep old route for backward compat
@app.post("/chat/takeover", tags=["Chat"])
def set_takeover_compat(req: TakeoverRequest):
    return set_takeover(req)


# ── SSE Real-time ───────────────────────────

@app.get("/api/v1/events", tags=["Realtime"])
async def sse_stream(request: Request):
    """
    Server-Sent Events endpoint.
    Frontend connects once; backend pushes updates instead of polling.
    """
    queue: asyncio.Queue = asyncio.Queue(maxsize=50)
    _sse_subscribers.append(queue)

    async def event_generator():
        # Send initial state immediately
        import json
        yield f"data: {json.dumps({'type': 'init', 'data': {'messages': state['messages'], 'takeover_mode': state['takeover_mode'], 'persona': state['persona']}}, ensure_ascii=False)}\n\n"
        try:
            while True:
                if await request.is_disconnected():
                    break
                try:
                    data = await asyncio.wait_for(queue.get(), timeout=25.0)
                    yield f"data: {data}\n\n"
                except asyncio.TimeoutError:
                    # Heartbeat to keep connection alive
                    yield ": ping\n\n"
        finally:
            if queue in _sse_subscribers:
                _sse_subscribers.remove(queue)

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
        },
    )
