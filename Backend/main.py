
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="TextTwin API",
    description="My personal AI texting replica",
    version="0.1.0"
)

# Allow our React development server to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to TextTwin!",
        "status": "Backend is running"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.post("/upload-chat")
async def upload_chat(file: UploadFile = File(...)):

    # Check the file extension
    if not file.filename.lower().endswith(".txt"):
        raise HTTPException(
            status_code=400,
            detail="Only .txt files are supported."
        )

    # Read the uploaded file into memory
    contents = await file.read()

    # Basic file-size limit: 10 MB
    if len(contents) > 10 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="File is too large. Maximum size is 10 MB."
        )

    if not contents:
        raise HTTPException(
            status_code=400,
            detail="The uploaded file is empty."
        )

    return {
        "message": "Chat file received successfully!",
        "filename": file.filename,
        "file_size_bytes": len(contents),
        "status": "received"
    }
