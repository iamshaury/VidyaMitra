from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from app.api import auth, resume, interview, roadmap

app = FastAPI(
    title="VidyaMitra API",
    description="AI-driven educational platform for Resume Evaluation, Mock Interviews, and Career Upskilling.",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(resume.router, prefix="/api/resume", tags=["Resume Intelligence"])
app.include_router(interview.router, prefix="/api/interview", tags=["Mock Interview"])
app.include_router(roadmap.router, prefix="/api/roadmap", tags=["Roadmap Engine"])

@app.get("/")
async def root():
    return {"message": "Welcome to VidyaMitra API. Visit /docs for documentation."}
