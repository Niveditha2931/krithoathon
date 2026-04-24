"""
Database package
Exports commonly used database components
"""
from database.db_setup import (
    engine,
    SessionLocal,
    get_db,
    get_db_context,
    create_tables,
    init_db,
    check_connection
)
from database.models import (
    Base,
    Patient,
    ClinicalData,
    GenomicProfile,
    AnalysisResult,
    Doctor,
    GenderEnum,
    LesionLocationEnum,
    OralHygieneEnum,
    GeneStatusEnum,
    DiagnosisEnum
)

__all__ = [
    # Database setup
    "engine",
    "SessionLocal",
    "get_db",
    "get_db_context",
    "create_tables",
    "init_db",
    "check_connection",
    
    # Models
    "Base",
    "Patient",
    "ClinicalData",
    "GenomicProfile",
    "AnalysisResult",
    "Doctor",
    
    # Enums
    "GenderEnum",
    "LesionLocationEnum",
    "OralHygieneEnum",
    "GeneStatusEnum",
    "DiagnosisEnum",
]
