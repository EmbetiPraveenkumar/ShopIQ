from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="ShopIQ API",
    description="Backend API for ShopIQ E-commerce Platform",
    version="1.0.0"
)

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
        "message": "Welcome to ShopIQ Backend!",
        "status": "Running"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "Healthy",
        "project": "ShopIQ"
    }


@app.get("/api/message")
def get_message():
    return {
        "message": "FastAPI backend is working successfully!"
    }