import os
import asyncio
import logging
from dotenv import load_dotenv
from google import genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    raise RuntimeError("GEMINI_API_KEY is not set")

root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
log_path = os.path.join(root_dir, "app.log")
logging.basicConfig(
    filename=log_path,
    level=logging.ERROR,
    format="%(asctime)s %(levelname)s %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S"
)

client = genai.Client(api_key=api_key)


async def generate_questions(job_title: str):

    prompt = f"""
    Generate 3 thoughtful interview questions for a candidate applying for the role of {job_title}.

    The questions should evaluate:
    - practical thinking
    - communication
    - problem-solving ability

    Return the questions as a plain numbered list, for example:
    1. Question one
    2. Question two
    3. Question three

    Return ONLY the numbered questions and nothing else.
    """

    def call_model():
        return client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

    loop = asyncio.get_event_loop()

    try:
        response = await loop.run_in_executor(
            None,
            call_model
        )
    except Exception as exc:
        logging.exception("Gemini service failed for job_title=%s", job_title)
        raise RuntimeError("The interview service is temporarily unavailable.") from exc

    return response.text