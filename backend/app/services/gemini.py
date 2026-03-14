import os
import google.generativeai as genai
from dotenv import load_dotenv
import json

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

class GeminiService:
    def __init__(self):
        self.model = genai.GenerativeModel('gemini-1.5-flash')

    async def evaluate_resume(self, resume_text: str):
        prompt = f"""
        Analyze the following resume text and identify the current skills of the candidate. 
        Compare these skills against industry standards for a modern software engineer role.
        Output a JSON object with the following structure:
        {{
            "current_skills": ["skill1", "skill2"],
            "required_skills": ["skill3", "skill4"],
            "skill_gaps": ["gap1", "gap2"],
            "match_percentage": 75,
            "feedback": "Your resume is strong in X but lacks Y."
        }}
        
        Resume Text:
        {resume_text}
        """
        
        response = self.model.generate_content(prompt)
        try:
            # Attempt to parse JSON from the response
            # Sometimes Gemini wraps JSON in markdown blocks
            content = response.text.strip()
            if content.startswith("```json"):
                content = content[7:-3].strip()
            elif content.startswith("```"):
                content = content[3:-3].strip()
            
            return json.loads(content)
        except Exception as e:
            return {
                "error": "Failed to parse AI response",
                "raw_response": response.text
            }

gemini_service = GeminiService()
