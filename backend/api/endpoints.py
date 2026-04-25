"""
API endpoints for prediction and explainability
"""
from fastapi import APIRouter, File, UploadFile, Form, HTTPException, Depends
from fastapi.responses import JSONResponse
from typing import List, Optional
import json
import time
import logging
from pydantic import BaseModel, Field

from models.schemas import (
    PredictionRequest, PredictionResponse, 
    DoctorCredentials, AuthToken
)
from utils.preprocessing import ImagePreprocessor, TabularPreprocessor
from utils.model_loader import ModelOrchestrator
from utils.auth import verify_doctor_token, create_access_token

logger = logging.getLogger(__name__)
router = APIRouter()


class DoctorSignUp(BaseModel):
    name: str = Field(..., min_length=2)
    email: str = Field(..., pattern=r"^[\w\.-]+@[\w\.-]+\.\w+$")
    password: str = Field(..., min_length=8)


def _display_name_from_email(email: str) -> str:
    local_part = email.split("@")[0].replace(".", " ").replace("_", " ").strip()
    return " ".join(chunk.capitalize() for chunk in local_part.split()) or "Doctor"


def _frontend_auth_response(email: str, name: Optional[str] = None) -> dict:
    access_token = create_access_token({"sub": email})
    resolved_name = name.strip() if name else _display_name_from_email(email)
    return {
        "token": access_token,
        "user": {
            "name": resolved_name,
            "email": email,
        },
        # Keep original fields for backward compatibility with existing /api/v1 clients.
        "access_token": access_token,
        "token_type": "bearer",
        "expires_in": 3600,
    }


@router.post("/predict", response_model=PredictionResponse)
async def predict_oral_cancer(
    intraoral_image: UploadFile = File(..., description="Intraoral clinical photograph"),
    histopathology_image: UploadFile = File(..., description="Histopathology slide image"),
    patient_data: str = Form(..., description="JSON string of patient, clinical, and genomic data"),
    model_orchestrator: ModelOrchestrator = Depends(lambda: get_orchestrator()),
    # token: str = Depends(verify_doctor_token)  # Uncomment for authentication
):
    """
    Main prediction endpoint with multimodal input
    
    Accepts:
    - Two image files (intraoral + histopathology)
    - JSON body with patient profile, clinical parameters, and genomic biomarkers
    
    Returns:
    - Diagnosis score with confidence
    - SHAP feature importance values
    - Grad-CAM heatmaps (base64 encoded)
    - Modality contribution breakdown
    """
    start_time = time.time()
    
    try:
        # Parse and validate patient data
        try:
            patient_dict = json.loads(patient_data)
            prediction_request = PredictionRequest(**patient_dict)
        except json.JSONDecodeError:
            raise HTTPException(status_code=400, detail="Invalid JSON in patient_data")
        except Exception as e:
            raise HTTPException(status_code=422, detail=f"Validation error: {str(e)}")
        
        # Validate image formats
        if not intraoral_image.content_type.startswith("image/"):
            raise HTTPException(status_code=400, detail="Intraoral file must be an image")
        if not histopathology_image.content_type.startswith("image/"):
            raise HTTPException(status_code=400, detail="Histopathology file must be an image")
        
        logger.info(f"Processing prediction for patient age {prediction_request.patient_profile.age}")
        
        # Read image bytes
        intraoral_bytes = await intraoral_image.read()
        histopathology_bytes = await histopathology_image.read()
        
        # Preprocess images asynchronously
        image_preprocessor = ImagePreprocessor()
        intraoral_tensor = await image_preprocessor.preprocess_async(
            intraoral_bytes, 
            image_type="intraoral"
        )
        histopathology_tensor = await image_preprocessor.preprocess_async(
            histopathology_bytes, 
            image_type="histopathology"
        )
        
        # Preprocess tabular data
        tabular_preprocessor = TabularPreprocessor()
        tabular_features = tabular_preprocessor.encode_features(
            prediction_request.patient_profile,
            prediction_request.clinical_parameters,
            prediction_request.genomic_biomarkers
        )
        
        # Run model inference with cross-attention fusion
        prediction_result = await model_orchestrator.predict(
            intraoral_image=intraoral_tensor,
            histopathology_image=histopathology_tensor,
            tabular_features=tabular_features,
            return_explanations=True
        )
        
        processing_time = (time.time() - start_time) * 1000
        
        # Build response
        response = PredictionResponse(
            diagnosis_score=prediction_result["score"],
            diagnosis_label="CANCER" if prediction_result["score"] > 0.5 else "NON_CANCER",
            confidence=prediction_result["confidence"],
            shap_values=prediction_result["shap_values"],
            gradcam_intraoral=prediction_result["gradcam_intraoral"],
            gradcam_histopathology=prediction_result["gradcam_histopathology"],
            modality_contributions=prediction_result["modality_contributions"],
            risk_factors=prediction_result["risk_factors"],
            processing_time_ms=processing_time,
            model_version="1.0.0"
        )
        
        logger.info(f"Prediction completed in {processing_time:.2f}ms: {response.diagnosis_label}")
        return response
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Prediction error: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")


@router.post("/auth/login")
async def doctor_login(credentials: DoctorCredentials):
    """
    Doctor authentication endpoint (placeholder)
    """
    # TODO: Implement actual authentication with database
    # For now, accept any credentials for development
    if "@" not in credentials.email:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    return _frontend_auth_response(credentials.email)


@router.post("/auth/signup")
async def doctor_signup(payload: DoctorSignUp):
    """
    Frontend-compatible signup endpoint.
    This is development-safe and does not persist users yet.
    """
    return _frontend_auth_response(payload.email, payload.name)


@router.get("/patients")
async def list_patients(_: dict = Depends(verify_doctor_token)):
    """
    Frontend-compatible patients endpoint.
    Returns mock rows until persistence is integrated.
    """
    return [
        {
            "id": "PT-1001",
            "name": "Rohan Mehta",
            "patientId": "P-0042",
            "age": 52,
            "risk": 82,
            "dateStr": "2026-04-24",
            "status": "Review"
        },
        {
            "id": "PT-1002",
            "name": "Kavya Iyer",
            "patientId": "P-0043",
            "age": 45,
            "risk": 63,
            "dateStr": "2026-04-23",
            "status": "Stable"
        },
        {
            "id": "PT-1003",
            "name": "Anil Kumar",
            "patientId": "P-0044",
            "age": 61,
            "risk": 29,
            "dateStr": "2026-04-22",
            "status": "Stable"
        }
    ]


@router.get("/models/status")
async def get_model_status(
    model_orchestrator: ModelOrchestrator = Depends(lambda: get_orchestrator())
):
    """
    Check model loading status and versions
    """
    return {
        "status": "ready" if model_orchestrator.is_ready() else "loading",
        "models": {
            "cnn_encoder": model_orchestrator.cnn_loaded,
            "vit_encoder": model_orchestrator.vit_loaded,
            "tab_transformer": model_orchestrator.tab_loaded,
            "fusion_layer": model_orchestrator.fusion_loaded
        },
        "version": "1.0.0"
    }


# Dependency helper
def get_orchestrator():
    """Get model orchestrator from app state"""
    from main import model_orchestrator
    if model_orchestrator is None:
        raise HTTPException(status_code=503, detail="Models not loaded")
    return model_orchestrator
