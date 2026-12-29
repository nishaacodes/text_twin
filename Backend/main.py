
from fastapi import FastAPI

app = FastAPI(
    title="TextTwin API",
    description="My personal AI texting replica",
    version="0.1.0"
)


@app.get("/")
def home():
    return {
        "message": "Welcome to TextTwin!",
        "status": "Backend is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
python -m uvicorn main:app --reload