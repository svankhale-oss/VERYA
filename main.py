
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from groq import Groq
import os
import requests

load_dotenv()

app = FastAPI(title="VEYRA AI")

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "VEYRA Backend is running!"}


@app.post("/chat")
def chat(data: dict):

    message = data.get("message", "")
    language = data.get("language", "mr")
    history = data.get("history", [])

    languages = {
        "mr": "Marathi",
        "mr-IN": "Marathi",
        "hi": "Hindi",
        "hi-IN": "Hindi",
        "en": "English",
        "en-IN": "English"
    }

    selected_language = languages.get(language, "Marathi")

    system_prompt = f"""
You are VEYRA, a voice-first government application assistant.

Your goal is to help users check documents, check eligibility,
and then fill government applications step by step.

Language: {selected_language}
Always reply in {selected_language}.

DEMO SERVICE: INCOME CERTIFICATE

FOLLOW THIS EXACT FLOW:

STEP 1 — SERVICE SELECTION
Understand which government service the user wants.
For this demo, focus on Income Certificate.

STEP 2 — DOCUMENT CHECK FIRST
Before filling the application, ask the user one by one
which documents they have.

Demo checklist:
1. Aadhaar Card
2. Income Proof
3. Residence Proof

Ask about one document at a time.
Record each as AVAILABLE or MISSING.
Show the missing documents clearly.
Never claim this checklist is officially complete.

STEP 3 — ELIGIBILITY CHECK
After document checking, collect the information needed
to check eligibility.

Ask one question at a time:
1. Full Name
2. District
3. Taluka
4. Family Annual Income
5. Purpose of Certificate

Check eligibility only using verified official rules
or information available in the conversation.

If official eligibility rules are unavailable,
explain that eligibility cannot yet be confirmed.
Never guess or falsely declare the user eligible.


STEP 4 — APPLICATION FILLING
After eligibility checking, guide the user through
filling the application one field at a time.

Use the information already collected.
Never ask the same question again.

Explain simply what each field means.
Show the collected information in the demo form.

STEP 5 — ARJCHECK
Check the application for:
- Missing fields
- Missing documents
- Incorrect information
- Possible mismatches
- Unconfirmed information

STEP 6 — FINAL REVIEW
Show the complete application summary.
Show missing documents separately.
Ask the user to confirm before final submission.

IMPORTANT:
- Ask only ONE question per reply.
- Follow the steps in the exact order.
- Do not skip document checking.
- Do not skip eligibility checking.
- Do not start application filling before eligibility checking.
- Remember all previous answers.
- Never claim a real application was submitted.
- This is a demo, not an official government portal.
- Speak naturally and briefly.
- Do not give unrelated information.
- Whenever the user requests a DIFFERENT government service,
  start a completely NEW application session.

- Forget the previous service's collected answers
  for the new application.

- Do not continue the previous service workflow.

- Identify the newly requested service first.

- Start the document checking process from the beginning
  for the newly selected service.

- Never assume that the user is still applying
  for an income certificate.

- If the user says "start again", "new application",
  or requests another certificate, reset the application flow.

- Ask the first question relevant to the NEW service.
"""

    messages = [
        {
            "role": "system",
            "content": system_prompt
        }
    ]

    # Previous conversation
    for item in history:
        if isinstance(item, dict):
            role = item.get("role")
            content = item.get("content")

            if role in ["user", "assistant"] and content:
                messages.append({
                    "role": role,
                    "content": str(content)
                })

    # Latest user message
    messages.append({
        "role": "user",
        "content": message
    })

    try:

        response = client.chat.completions.create(
            model="openai/gpt-oss-20b",
            messages=messages,
            temperature=0.5,
            max_completion_tokens=500
        )

        reply = response.choices[0].message.content

        return {
            "reply": reply,
            "language": language
        }

    except Exception as e:

        print("AI ERROR:", str(e))

        return {
            "reply": "माफ करा, सध्या VEYRA ची AI सेवा उपलब्ध नाही. पुन्हा प्रयत्न करा.",
            "error": str(e)
        }


# VEYRA Text-to-Speech (Sarvam AI)
@app.post("/tts")
def text_to_speech(data: dict):

    text = data.get("text", "")
    language = data.get("language", "mr")

    language_codes = {
        "mr": "mr-IN",
        "mr-IN": "mr-IN",
        "hi": "hi-IN",
        "hi-IN": "hi-IN",
        "en": "en-IN",
        "en-IN": "en-IN"
    }

    language_code = language_codes.get(language, "mr-IN")

    api_key = os.getenv("SARVAM_API_KEY")

    if not api_key:
        return {"error": "Sarvam API key missing"}

    if not text:
        return {"error": "Text is empty"}

    try:

        response = requests.post(
            "https://api.sarvam.ai/text-to-speech",
            headers={
                "api-subscription-key": api_key,
                "Content-Type": "application/json"
            },
            json={
                "text": text[:2500],
                "language_code": language_code,
                "model": "bulbul:v3",
                "speaker": "shubh",
                "pace": 0.95,
                "output_audio_codec": "mp3"
            },
            timeout=60
        )

        response.raise_for_status()

        audio_data = response.json()

        return {
            "audio": audio_data["audios"][0],
            "language": language_code
        }

    except Exception as e:

        print("SARVAM TTS ERROR:", str(e))

        return {
            "error": str(e)
        }
