import uuid
from datetime import datetime
from typing import List, Dict
from app.services.gemini import gemini_service

class InterviewSession:
    def __init__(self, session_id: str, role: str):
        self.session_id = session_id
        self.role = role
        self.history: List[Dict[str, str]] = []
        self.status = "ongoing"
        self.created_at = datetime.utcnow()

class InterviewManager:
    def __init__(self):
        self.sessions: Dict[str, InterviewSession] = {}

    def create_session(self, role: str) -> str:
        session_id = str(uuid.uuid4())
        self.sessions[session_id] = InterviewSession(session_id, role)
        return session_id

    async def conduct_interview(self, session_id: str, user_input: str):
        session = self.sessions.get(session_id)
        if not session:
            return {"error": "Session not found"}
        
        # evaluation prompt
        prompt = f"""
        You are an expert technical interviewer for the role of {session.role}.
        The candidate says: "{user_input}"
        
        Previous conversation: {session.history[-2:] if len(session.history) > 0 else "None"}
        
        Evaluate the response based on:
        1. Technical Accuracy
        2. Confidence
        3. Tone (professional, hesitant, etc.)
        
        Then, provide your next interview question.
        
        Output JSON:
        {{
            "evaluation": {{
                "technical_accuracy": "score (0-10)",
                "confidence": "high/medium/low",
                "tone": "description",
                "feedback": "constructive feedback"
            }},
            "next_question": "your next question"
        }}
        """
        
        evaluation = await gemini_service.model.generate_content_async(prompt)
        # parsing similar to gemini service
        # (could refactor this common parsing logic later)
        content = evaluation.text.strip()
        if content.startswith("```json"):
            content = content[7:-3].strip()
        elif content.startswith("```"):
            content = content[3:-3].strip()
        
        import json
        result = json.loads(content)
        
        session.history.append({"user": user_input, "bot": result["next_question"]})
        return result

interview_manager = InterviewManager()
