from fastapi import FastAPI

app = FastAPI(
    title="ShopIQ API",
    description="AI-Powered E-commerce Platform",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "Welcome to ShopIQ API",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "ShopIQ"
    }
