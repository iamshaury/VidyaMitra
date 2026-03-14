from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.gemini import gemini_service
import io

router = APIRouter()

@router.post("/evaluate")
async def evaluate_resume(file: UploadFile = File(...)):
    if not file.filename.endswith(('.pdf', '.docx', '.txt')):
        raise HTTPException(status_code=400, detail="Invalid file type. Only PDF, DOCX, and TXT are supported.")
    
    # For now, we read as text. For PDF/DOCX, a real parser like PyPDF2 or python-docx is needed.
    # Placeholder for text extraction logic
    try:
        content = await file.read()
        resume_text = content.decode("utf-8", errors="ignore") # Simplified for now
        
        evaluation = await gemini_service.evaluate_resume(resume_text)
        return evaluation
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing resume: {str(e)}")
