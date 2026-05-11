from pydantic import BaseModel, Field

class InterviewRequest(BaseModel):
    job_title: str = Field(..., 
                description="The title of the job for which to conduct an interview",
                example="Software Engineer",
                min_length=2,
                max_length=100)