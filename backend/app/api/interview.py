from fastapi import APIRouter, HTTPException
from app.services.interview import interview_manager
from pydantic import BaseModel

router = APIRouter()

class InterviewRequest(BaseModel):
    role: str

class ResponseRequest(BaseModel):
    session_id: str
    user_input: str

@router.post("/session")
async def create_session(request: InterviewRequest):
    session_id = interview_manager.create_session(request.role)
    return {"session_id": session_id, "status": "started"}

@router.post("/respond")
async def get_feedback(request: ResponseRequest):
    try:
        result = await interview_manager.conduct_interview(request.session_id, request.user_input)
        if "error" in result:
            raise HTTPException(status_code=404, detail=result["error"])
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
