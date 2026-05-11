from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from app.schemas.interview import InterviewRequest
from app.services.gemini_service import generate_questions

app = FastAPI()

app.mount("/static", StaticFiles(directory="app/static"), name="static")


@app.get("/")
async def home():
    return FileResponse("app/static/index.html")


@app.post("/generate-questions")
async def generate_interview_questions(payload: InterviewRequest):
    questions = await generate_questions(payload.job_title)

    return {
        "job_title": payload.job_title,
        "questions": questions
    }