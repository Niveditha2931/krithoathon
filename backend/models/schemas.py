"""
Pydantic schemas for request/response validation
"""
from pydantic import BaseModel, Field, validator
from typing import Optional, List, Dict
from enum import Enum


class SexEnum(str, Enum):
    MALE = "male"
    FEMALE = "female"
    OTHER = "other"


class LesionLocationEnum(str, Enum):
    TONGUE = "tongue"
    FLOOR_OF_MOUTH = "floor_of_mouth"
    BUCCAL_MUCOSA = "buccal_mucosa"
    GINGIVA = "gingiva"
    HARD_PALATE = "hard_palate"
    SOFT_PALATE = "soft_palate"
    LIP = "lip"
    OTHER = "other"


class TP53StatusEnum(str, Enum):
    WILD_TYPE = "wild_type"
    MUTANT = "mutant"
    UNKNOWN = "unknown"


class EGFRStatusEnum(str, Enum):
    NORMAL = "normal"
    AMPLIFIED = "amplified"
    UNKNOWN = "unknown"


class PatientProfile(BaseModel):
    """Patient demographic and lifestyle data"""
    age: int = Field(..., ge=0, le=120, description="Patient age in years")
    sex: SexEnum = Field(..., description="Patient biological sex")
    tobacco_use: bool = Field(..., description="History of tobacco use")
    tobacco_pack_years: Optional[float] = Field(None, ge=0, description="Pack-years of tobacco use")
    alcohol_use: bool = Field(default=False, description="History of alcohol use")
    
    @validator('tobacco_pack_years')
    def validate_tobacco_pack_years(cls, v, values):
        if values.get('tobacco_use') and v is None:
            raise ValueError("tobacco_pack_years required when tobacco_use is True")
        return v


class ClinicalParameters(BaseModel):
    """Clinical examination findings"""
    lesion_size_mm: float = Field(..., ge=0, le=200, description="Lesion size in millimeters")
    lesion_location: LesionLocationEnum = Field(..., description="Anatomical location of lesion")
    tnm_stage_t: Optional[str] = Field(None, pattern="^T[0-4][a-c]?$", description="TNM T stage")
    tnm_stage_n: Optional[str] = Field(None, pattern="^N[0-3][a-c]?$", description="TNM N stage")
    tnm_stage_m: Optional[str] = Field(None, pattern="^M[0-1]$", description="TNM M stage")
    ulceration_present: bool = Field(default=False, description="Presence of ulceration")
    pain_score: Optional[int] = Field(None, ge=0, le=10, description="Pain score 0-10")


class GenomicBiomarkers(BaseModel):
    """Genomic and molecular markers"""
    tp53_status: TP53StatusEnum = Field(..., description="TP53 mutation status")
    egfr_status: EGFRStatusEnum = Field(..., description="EGFR amplification status")
    hpv_positive: Optional[bool] = Field(None, description="HPV status")
    ki67_index: Optional[float] = Field(None, ge=0, le=100, description="Ki-67 proliferation index")


class PredictionRequest(BaseModel):
    """Complete prediction request with all modalities"""
    patient_profile: PatientProfile
    clinical_parameters: ClinicalParameters
    genomic_biomarkers: GenomicBiomarkers


class FeatureImportance(BaseModel):
    """SHAP feature importance values"""
    feature_name: str
    importance_value: float
    contribution: str  # "positive" or "negative"


class GradCAMResult(BaseModel):
    """Grad-CAM heatmap result"""
    image_type: str  # "intraoral" or "histopathology"
    heatmap_base64: str
    attention_regions: List[Dict[str, float]]  # Bounding boxes of high-attention areas


class PredictionResponse(BaseModel):
    """AI prediction response with explainability"""
    diagnosis_score: float = Field(..., ge=0, le=1, description="Cancer probability score")
    diagnosis_label: str = Field(..., description="CANCER or NON_CANCER")
    confidence: float = Field(..., ge=0, le=1, description="Model confidence")
    
    # XAI components
    shap_values: List[FeatureImportance] = Field(..., description="Top feature importances")
    gradcam_intraoral: GradCAMResult = Field(..., description="Intraoral image explanation")
    gradcam_histopathology: GradCAMResult = Field(..., description="Histopathology explanation")
    
    # Model insights
    modality_contributions: Dict[str, float] = Field(
        ..., 
        description="Contribution of each modality (image_cnn, image_vit, tabular, genomic)"
    )
    risk_factors: List[str] = Field(..., description="Identified risk factors")
    
    # Metadata
    processing_time_ms: float
    model_version: str


class AuthToken(BaseModel):
    """Doctor authentication token"""
    access_token: str
    token_type: str = "bearer"
    expires_in: int


class DoctorCredentials(BaseModel):
    """Doctor login credentials"""
    email: str = Field(..., pattern=r"^[\w\.-]+@[\w\.-]+\.\w+$")
    password: str = Field(..., min_length=8)
