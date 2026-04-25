"""
FastAPI Backend for KR0468: Multimodal Oral Cancer AI System
Senior Python Backend Engineer Implementation
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import uvicorn
from typing import Optional
import logging
import os

from api.endpoints import router as api_router
from utils.model_loader import ModelOrchestrator

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Global model orchestrator
model_orchestrator: Optional[ModelOrchestrator] = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Load models on startup, cleanup on shutdown"""
    global model_orchestrator
    logger.info("Loading AI models...")
    model_orchestrator = ModelOrchestrator()
    await model_orchestrator.load_models()
    logger.info("Models loaded successfully")
    yield
    logger.info("Shutting down...")


# Initialize FastAPI app
app = FastAPI(
    title="Multimodal Oral Cancer AI API",
    description="High-performance backend for oral cancer diagnosis using multimodal AI",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware for frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # Vite/React dev servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routes
app.include_router(api_router, prefix="/api/v1")
app.include_router(api_router, prefix="/api")


@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "Multimodal Oral Cancer AI",
        "version": "1.0.0"
    }


@app.get("/health")
async def health_check():
    """Detailed health check"""
    global model_orchestrator
    return {
        "status": "healthy",
        "models_loaded": model_orchestrator is not None and model_orchestrator.is_ready(),
        "endpoints": ["/api/v1/predict", "/api/v1/explain"]
    }


def get_model_orchestrator() -> ModelOrchestrator:
    """Dependency to get model orchestrator"""
    if model_orchestrator is None:
        raise HTTPException(status_code=503, detail="Models not loaded yet")
    return model_orchestrator


if __name__ == "__main__":
    api_host = os.getenv("API_HOST", "0.0.0.0")
    api_port = int(os.getenv("API_PORT", "3001"))
    uvicorn.run(
        "main:app",
        host=api_host,
        port=api_port,
        reload=True,
        log_level="info"
    )
