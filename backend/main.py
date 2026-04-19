from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from llm import ask_llm
import logging

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="Study Buddy API", version="1.0")

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins (can be restricted in production)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    """Schema for chat request"""
    message: str
    history: list
    mode: str


class ChatResponse(BaseModel):
    """Schema for chat response"""
    response: str


@app.get("/")
def read_root():
    """Health check endpoint"""
    return {"message": "Study Buddy API is running"}


@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    """
    Main chat endpoint
    
    Args:
        request: ChatRequest with message, history, and mode
    
    Returns:
        ChatResponse with AI response
    """
    logger.info(f"📨 Received chat request: mode={request.mode}, message_len={len(request.message)}")
    
    try:
        response = ask_llm(request.message, request.history, request.mode)
        logger.info(f"✅ Generated response: {len(response)} chars")
        return ChatResponse(response=response)
    except Exception as e:
        logger.error(f"❌ Error in chat endpoint: {str(e)}")
        raise


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)