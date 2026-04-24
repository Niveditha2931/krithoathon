"""
API endpoints for prediction and explainability
"""
from fastapi import APIRouter, File, UploadFile, Form, HTTPException, Depends
from fastapi.responses import JSONResponse
from typing import List
import json
import time
import logging

from models.schemas import (
    PredictionRequest, PredictionResponse, 
    DoctorCredentials, AuthToken
)
from utils.preprocessing import ImagePreprocessor, TabularPreprocessor
from utils.model_loader import ModelOrchestrator
from utils.auth import verify_doctor_token, create_access_token

logger = logging.getLogger(__name__)
router = APIRouter()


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


@router.post("/auth/login", response_model=AuthToken)
async def doctor_login(credentials: DoctorCredentials):
    """
    Doctor authentication endpoint (placeholder)
    """
    # TODO: Implement actual authentication with database
    # For now, accept any credentials for development
    if "@" not in credentials.email:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token = create_access_token({"sub": credentials.email})
    return AuthToken(
        access_token=access_token,
        token_type="bearer",
        expires_in=3600
    )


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
