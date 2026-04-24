"""
SQLAlchemy ORM Models for KR0468: Oral Cancer Multimodal AI System
Lead Full-Stack Architect Implementation
"""
from sqlalchemy import Column, String, Integer, Float, Boolean, DateTime, ForeignKey, Enum, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship, declarative_base
from sqlalchemy.sql import func
import uuid
import enum

Base = declarative_base()


# Enums for type safety
class GenderEnum(str, enum.Enum):
    MALE = "male"
    FEMALE = "female"
    OTHER = "other"


class LesionLocationEnum(str, enum.Enum):
    TONGUE = "tongue"
    FLOOR_OF_MOUTH = "floor_of_mouth"
    BUCCAL_MUCOSA = "buccal_mucosa"
    GINGIVA = "gingiva"
    HARD_PALATE = "hard_palate"
    SOFT_PALATE = "soft_palate"
    LIP = "lip"
    OTHER = "other"


class OralHygieneEnum(str, enum.Enum):
    POOR = "poor"
    FAIR = "fair"
    GOOD = "good"
    EXCELLENT = "excellent"


class GeneStatusEnum(str, enum.Enum):
    WILD_TYPE = "wild_type"
    MUTANT = "mutant"
    AMPLIFIED = "amplified"
    DELETED = "deleted"
    UNKNOWN = "unknown"


class DiagnosisEnum(str, enum.Enum):
    OSCC = "OSCC"  # Oral Squamous Cell Carcinoma
    BENIGN = "Benign"
    SUSPICIOUS = "Suspicious"
    INDETERMINATE = "Indeterminate"


class Patient(Base):
    """
    Core patient identity table
    Parent table for all patient-related data
    """
    __tablename__ = "patients"
    
    # Primary Key
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    
    # Core Identity
    name = Column(String(255), nullable=False, index=True)
    gender = Column(Enum(GenderEnum), nullable=False)
    age = Column(Integer, nullable=False)
    
    # Contact Information
    email = Column(String(255), unique=True, nullable=True, index=True)
    phone = Column(String(20), nullable=True)
    
    # Medical Record Number (Hospital-specific)
    mrn = Column(String(50), unique=True, nullable=True, index=True)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Soft delete flag
    is_active = Column(Boolean, default=True, nullable=False)
    
    # Relationships (One-to-Many)
    clinical_data = relationship("ClinicalData", back_populates="patient", cascade="all, delete-orphan")
    genomic_profiles = relationship("GenomicProfile", back_populates="patient", cascade="all, delete-orphan")
    analysis_results = relationship("AnalysisResult", back_populates="patient", cascade="all, delete-orphan")
    
    def __repr__(self):
        return f"<Patient(id={self.id}, name={self.name}, age={self.age})>"


class ClinicalData(Base):
    """
    Clinical examination and lifestyle data
    Linked to Patient via foreign key
    """
    __tablename__ = "clinical_data"
    
    # Primary Key
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    
    # Foreign Key to Patient
    patient_id = Column(UUID(as_uuid=True), ForeignKey("patients.id", ondelete="CASCADE"), nullable=False, index=True)
    
    # Lesion Information
    lesion_location = Column(Enum(LesionLocationEnum), nullable=False)
    lesion_size_mm = Column(Float, nullable=False)
    ulceration_present = Column(Boolean, default=False)
    pain_score = Column(Integer, nullable=True)  # 0-10 scale
    
    # TNM Staging (Clinical)
    tnm_stage_t = Column(String(10), nullable=True)  # T0-T4
    tnm_stage_n = Column(String(10), nullable=True)  # N0-N3
    tnm_stage_m = Column(String(10), nullable=True)  # M0-M1
    
    # Lifestyle Factors
    tobacco_use = Column(Boolean, default=False, nullable=False)
    tobacco_pack_years = Column(Float, nullable=True)  # Pack-years calculation
    alcohol_use = Column(Boolean, default=False, nullable=False)
    alcohol_units_per_week = Column(Float, nullable=True)
    
    # Oral Health
    oral_hygiene_status = Column(Enum(OralHygieneEnum), nullable=True)
    
    # Additional Clinical Notes
    clinical_notes = Column(Text, nullable=True)
    
    # Timestamps
    recorded_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationship
    patient = relationship("Patient", back_populates="clinical_data")
    
    def __repr__(self):
        return f"<ClinicalData(id={self.id}, patient_id={self.patient_id}, lesion={self.lesion_location})>"


class GenomicProfile(Base):
    """
    Genomic and molecular biomarker data
    Linked to Patient via foreign key
    """
    __tablename__ = "genomic_profiles"
    
    # Primary Key
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    
    # Foreign Key to Patient
    patient_id = Column(UUID(as_uuid=True), ForeignKey("patients.id", ondelete="CASCADE"), nullable=False, index=True)
    
    # Key Biomarkers
    tp53_status = Column(Enum(GeneStatusEnum), nullable=False)
    egfr_status = Column(Enum(GeneStatusEnum), nullable=False)
    cdkn2a_status = Column(Enum(GeneStatusEnum), nullable=True)
    
    # Additional Markers
    hpv_positive = Column(Boolean, nullable=True)
    ki67_index = Column(Float, nullable=True)  # Proliferation index (0-100%)
    
    # Genomic Test Information
    test_date = Column(DateTime(timezone=True), nullable=True)
    test_method = Column(String(100), nullable=True)  # e.g., "NGS", "IHC", "PCR"
    lab_name = Column(String(255), nullable=True)
    
    # Additional Notes
    genomic_notes = Column(Text, nullable=True)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationship
    patient = relationship("Patient", back_populates="genomic_profiles")
    
    def __repr__(self):
        return f"<GenomicProfile(id={self.id}, patient_id={self.patient_id}, tp53={self.tp53_status})>"


class AnalysisResult(Base):
    """
    AI model predictions and analysis results
    Stores diagnosis, confidence scores, and file paths
    """
    __tablename__ = "analysis_results"
    
    # Primary Key
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    
    # Foreign Key to Patient
    patient_id = Column(UUID(as_uuid=True), ForeignKey("patients.id", ondelete="CASCADE"), nullable=False, index=True)
    
    # Link to Clinical Data (optional - for tracking which clinical visit this analysis is for)
    clinical_data_id = Column(UUID(as_uuid=True), ForeignKey("clinical_data.id", ondelete="SET NULL"), nullable=True)
    
    # AI Diagnosis
    diagnosis = Column(Enum(DiagnosisEnum), nullable=False, index=True)
    confidence_score = Column(Float, nullable=False)  # 0.0 to 1.0
    
    # Pathological Staging (AI-predicted)
    pathological_tnm_t = Column(String(10), nullable=True)
    pathological_tnm_n = Column(String(10), nullable=True)
    pathological_tnm_m = Column(String(10), nullable=True)
    
    # Risk Assessment
    risk_score = Column(Float, nullable=True)  # Overall risk score
    risk_factors = Column(Text, nullable=True)  # JSON array of identified risk factors
    
    # File Paths (DO NOT store images in DB)
    intraoral_image_path = Column(String(500), nullable=True)
    histopathology_image_path = Column(String(500), nullable=True)
    gradcam_intraoral_path = Column(String(500), nullable=True)
    gradcam_histopathology_path = Column(String(500), nullable=True)
    shap_values_path = Column(String(500), nullable=True)  # Path to JSON file with SHAP values
    
    # Model Information
    model_version = Column(String(50), nullable=False)
    processing_time_ms = Column(Float, nullable=True)
    
    # Modality Contributions (JSON)
    modality_contributions = Column(Text, nullable=True)  # JSON object
    
    # Doctor Review
    reviewed_by_doctor = Column(Boolean, default=False)
    doctor_notes = Column(Text, nullable=True)
    doctor_id = Column(UUID(as_uuid=True), nullable=True)  # Link to doctor/user table (future)
    
    # Timestamps
    analyzed_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False, index=True)
    reviewed_at = Column(DateTime(timezone=True), nullable=True)
    
    # Relationships
    patient = relationship("Patient", back_populates="analysis_results")
    clinical_data = relationship("ClinicalData")
    
    def __repr__(self):
        return f"<AnalysisResult(id={self.id}, patient_id={self.patient_id}, diagnosis={self.diagnosis}, confidence={self.confidence_score})>"


class Doctor(Base):
    """
    Doctor/Clinician user accounts
    For authentication and tracking who performed analyses
    """
    __tablename__ = "doctors"
    
    # Primary Key
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    
    # Authentication
    email = Column(String(255), unique=True, nullable=False, index=True)
    hashed_password = Column(String(255), nullable=False)
    
    # Profile
    full_name = Column(String(255), nullable=False)
    specialization = Column(String(100), nullable=True)
    license_number = Column(String(50), unique=True, nullable=True)
    
    # Hospital/Institution
    institution = Column(String(255), nullable=True)
    department = Column(String(100), nullable=True)
    
    # Account Status
    is_active = Column(Boolean, default=True, nullable=False)
    is_verified = Column(Boolean, default=False, nullable=False)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    last_login = Column(DateTime(timezone=True), nullable=True)
    
    def __repr__(self):
        return f"<Doctor(id={self.id}, name={self.full_name}, email={self.email})>"
