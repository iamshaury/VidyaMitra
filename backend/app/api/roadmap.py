from fastapi import APIRouter, HTTPException
from app.services.gemini import gemini_service
from pydantic import BaseModel
import json

router = APIRouter()

class RoadmapRequest(BaseModel):
    goal: str
    current_skills: list[str] = []

@router.post("/generate")
async def generate_roadmap(request: RoadmapRequest):
    prompt = f"""
    Create a detailed, step-by-step career roadmap for a user whose goal is: {request.goal}.
    The user's current skills are: {', '.join(request.current_skills) or "None provided"}.
    
    The roadmap should include:
    1. A list of sequential phases.
    2. Key topics/skills to learn in each phase.
    3. Recommended project ideas to solidify learning.
    4. Estimated timeline for each phase.
    
    Output JSON:
    {{
        "goal": "{request.goal}",
        "roadmap": [
            {{
                "phase": "Phase Name",
                "topics": ["topic1", "topic2"],
                "projects": ["project1"],
                "timeline": "X weeks"
            }}
        ]
    }}
    """
    
    try:
        response = await gemini_service.model.generate_content_async(prompt)
        content = response.text.strip()
        if content.startswith("```json"):
            content = content[7:-3].strip()
        elif content.startswith("```"):
            content = content[3:-3].strip()
            
        return json.loads(content)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate roadmap: {str(e)}")
