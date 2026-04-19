# Study Buddy AI 🤖

A web app that helps students learn using AI-powered conversations with Google Gemini. It has two modes: explain concepts or take quizzes.

## What It Does

Study Buddy has two learning modes:
- **Explain Mode**: An AI tutor breaks down concepts step-by-step, asks questions, and keeps you engaged
- **Quiz Mode**: An AI quiz master asks you one question at a time, gives feedback, and tracks your score

The app remembers your full conversation and switches modes instantly.

## How It Works

```
React Frontend (http://localhost:5173)
        ↓ sends message + history + mode
FastAPI Backend (http://localhost:8000)
        ↓ sends to Gemini with system prompt
Google Gemini 2.5 Flash API
        ↓ returns response
Backend sends back → Frontend displays in chat
```

The key idea: **same code, different system prompt = different AI behavior**. That's why mode switching is instant.

## Tech Stack

| Part | Tech | Why |
|------|------|-----|
| Frontend | React + Vite | Fast, easy to build UIs |
| Backend | FastAPI + Python | Simple, type-safe API |
| LLM | Google Gemini 2.5 Flash | Fast, free tier available |
| Storage | None (frontend memory) | Keeps it simple for a school project |

## Quick Start

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows

pip install -r requirements.txt
cp .env.example .env
# Add your Gemini API key to .env

python -m uvicorn main:app --reload
```
Backend runs on `http://localhost:8000`

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`

## What's Inside

```
study_buddy/
├── backend/
│   ├── main.py          # API endpoint
│   ├── llm.py           # System prompts + Gemini integration
│   └── requirements.txt
├── frontend/
│   └── src/
│       ├── Chat.jsx     # Main chat UI
│       ├── api.js       # API calls
│       └── App.css      # Styling
└── .gitignore           # Don't commit .env!
```

## Known Limitations

**What doesn't work yet:**
- Conversations disappear when you refresh (no database)
- No user accounts (single-user only)
- No streaming (wait for full response)
- Limited by Google's free tier quotas
- No login or security features
- Raw error messages when API fails

**Why we didn't add these:**
- This is a school project, not production software
- Database and authentication add lots of complexity
- Learning the core concepts is more important

**What would be needed for production:**
- SQLite/PostgreSQL database to save conversations
- User authentication with passwords
- Streaming responses (WebSockets or SSE)
- Rate limiting and monitoring
- HTTPS and proper CORS setup
- Better error handling
- Unit tests and integration tests

## AI Tools Used

- **GitHub Copilot**: Wrote boilerplate React components
- **Claude**: Debugged API issues and wrote documentation  
- **Gemini**: Tested the tutoring prompts during development

---

**Setup takes ~5 minutes. To use:** type a question, pick a mode, start learning!

✅ Real-time chat interface  
✅ Loading indicators  
✅ Error handling  
✅ CORS enabled for frontend-backend communication  
✅ Clean and intuitive UI

## 🔧 API Endpoints

### POST /chat

**Request:**
```json
{
  "message": "What is photosynthesis?",
  "history": [
    {"user": "Hi", "ai": "Hello! How can I help?"}
  ],
  "mode": "explain"
}
```

**Response:**
```json
{
  "response": "Photosynthesis is the process..."
}
```

**Modes:**
- `explain` - Step-by-step explanations
- `quiz` - Question and answer evaluation

## ⚠️ Limitations

- Conversation history is stored locally in the browser (resets on refresh)
- Requires valid Gemini API key with quota
- Single user application (not designed for multi-user scenarios)
- No persistent database

## 🛠️ Technologies Used

- **Frontend**: React 18, Vite, CSS3
- **Backend**: Python 3, FastAPI, Uvicorn
- **LLM**: Google Gemini 2.5 Flash
- **Communication**: HTTP REST API, CORS

## 🔑 Environment Variables

Create a `.env` file in the `backend/` directory:

```
GEMINI_API_KEY=your_api_key_here
```

Get your API key from: https://aistudio.google.com/

## 📝 License

This project is for educational purposes as part of a university capstone project.

## 👨‍💻 Developer

Generated as a complete working project for Level 2 AI-powered web application