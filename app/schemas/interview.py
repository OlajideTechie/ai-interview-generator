from pydantic import BaseModel

class InterviewRequest(BaseModel):
    job_title: str