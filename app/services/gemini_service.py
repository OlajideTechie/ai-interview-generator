import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-1.5-flash")


def generate_questions(job_title: str):

    prompt = f"""
    Generate 3 thoughtful interview questions for a candidate applying for the role of {job_title}.

    The questions should evaluate:
    - practical thinking
    - communication
    - problem-solving ability

    Return only the questions in numbered format.
    """

    response = model.generate_content(prompt)

    return response.text