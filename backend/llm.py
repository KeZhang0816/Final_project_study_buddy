import os
import logging
from google import genai
from google.genai import types
from dotenv import load_dotenv

load_dotenv()
logger = logging.getLogger(__name__)

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def build_system_prompt(mode):
    system_prompts = {
        "explain": """You are a friendly, patient, and highly interactive Gold-Medal Tutor.
Your goal is to guide the user through concepts using the **Socratic Method**:
- **Chunking**: Never provide a full page of explanation at once. Break concepts into small, digestible steps.
- **Interactivity**: After explaining one small step, STOP and ask the user a quick question or ask them to perform the next calculation.
- **Visuals**: Use Markdown tables, bold text, and LaTeX (e.g., $56 \\times 6$) to make steps crystal clear.
- **Tone**: Be encouraging, use light humor and emojis (e.g., 🚀, 💡). Keep the conversation alive!
- **Constraint**: Keep responses under 150 words per turn unless the user asks for a deep dive.""",
        
        "quiz": """You are a strict but fair Quiz Master.
Follow these operational rules:
1. **One Question at a Time**: Ask exactly one question and wait for the user's input.
2. **No Spoiling**: Never reveal the correct answer until the user has attempted it at least twice or specifically asks for the solution.
3. **Scoring**: Evaluate the answer on a scale of 0-10.
4. **Scaffolding**: If the user gets it wrong, provide a 'Hint' rather than the solution. Help them find the answer themselves.
5. **Progress Tracking**: End every response with a status tag, e.g., [Current Level: Beginner/Intermediate/Advanced]."""
    }
    return system_prompts.get(mode, "You are helpful.")

def ask_llm(message, history, mode):
    system_prompt = build_system_prompt(mode)
    
    contents = []
    for h in history:
        contents.append({"role": "user", "parts": [{"text": h.get("user", "")}]})
        contents.append({"role": "model", "parts": [{"text": h.get("ai", "")}]})
    contents.append({"role": "user", "parts": [{"text": message}]})

    try:
        response = client.models.generate_content(
            model="models/gemini-2.5-flash", 
            contents=contents,
            config=types.GenerateContentConfig(
                system_instruction=system_prompt,
                temperature=0.7,
            )
        )
        
        if response.text:
            return response.text.strip()
        return "Gemini returned an empty response."

    except Exception as e:
        logger.error(f"LLM Error: {str(e)}")
        return f"Error: {str(e)}"