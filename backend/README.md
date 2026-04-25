# Multimodal Oral Cancer AI - Backend

High-performance FastAPI backend for KR0468: Multimodal Oral Cancer AI system.

## Architecture

### Multimodal AI Pipeline
1. **Image Processing**: CNN + ViT patch encoder for intraoral and histopathology images
2. **Tabular Processing**: TabTransformer/GNN for patient demographics, clinical parameters, and genomic biomarkers
3. **Fusion Layer**: Cross-attention mechanism to combine all modalities
4. **XAI Components**: SHAP values for feature importance + Grad-CAM for visual explainability

## Project Structure

```
backend/
├── main.py                 # FastAPI app initialization
├── api/
│   └── endpoints.py        # API routes (/predict, /auth)
├── models/
│   ├── schemas.py          # Pydantic models for validation
│   └── weights/            # Model checkpoint files (not in repo)
├── utils/
│   ├── preprocessing.py    # Image & tabular preprocessing
│   ├── model_loader.py     # Model orchestration
│   └── auth.py             # JWT authentication
├── requirements.txt
└── .env.example
```

## Installation

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy environment file
cp .env.example .env
# Edit .env with your configuration
```

## Running the Server

```bash
# Development mode with auto-reload
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Frontend-compatible local mode (matches React calls to localhost:3001)
python app.py

# Production mode
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

## API Endpoints

### POST /api/v1/predict
Main prediction endpoint accepting multimodal input.

**Request:**
- `intraoral_image`: File (JPEG/PNG)
- `histopathology_image`: File (JPEG/PNG)
- `patient_data`: JSON string containing:
  - `patient_profile`: Age, sex, tobacco use, pack-years
  - `clinical_parameters`: Lesion size, location, TNM stage, ulceration
  - `genomic_biomarkers`: TP53 status, EGFR amplification, HPV, Ki-67

**Response:**
```json
{
  "diagnosis_score": 0.87,
  "diagnosis_label": "CANCER",
  "confidence": 0.74,
  "shap_values": [...],
  "gradcam_intraoral": {...},
  "gradcam_histopathology": {...},
  "modality_contributions": {...},
  "risk_factors": [...],
  "processing_time_ms": 245.3,
  "model_version": "1.0.0"
}
```

### POST /api/v1/auth/login
Doctor authentication endpoint.

**Request:**
```json
{
  "email": "doctor@hospital.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "token_type": "bearer",
  "expires_in": 3600
}
```

### GET /api/v1/models/status
Check model loading status.

## Frontend Integration

Default local frontend API base URL:

```
http://localhost:3001/api
```

### Example: Calling from React

```javascript
const predictOralCancer = async (intraoral, histopathology, patientData) => {
  const formData = new FormData();
  formData.append('intraoral_image', intraoral);
  formData.append('histopathology_image', histopathology);
  formData.append('patient_data', JSON.stringify({
    patient_profile: {
      age: 55,
      sex: "male",
      tobacco_use: true,
      tobacco_pack_years: 30.5
    },
    clinical_parameters: {
      lesion_size_mm: 15.2,
      lesion_location: "tongue",
      tnm_stage_t: "T2",
      ulceration_present: true
    },
    genomic_biomarkers: {
      tp53_status: "mutant",
      egfr_status: "amplified",
      hpv_positive: false,
      ki67_index: 45.3
    }
  }));

  const response = await fetch('http://localhost:8000/api/v1/predict', {
    method: 'POST',
    body: formData,
    headers: {
      'Authorization': `Bearer ${accessToken}`
    }
  });

  return await response.json();
};
```

## Security Features

- CORS middleware configured for frontend origins
- JWT-based authentication for doctors
- Input validation with Pydantic schemas
- File type validation for image uploads
- Async processing to prevent blocking

## Performance Optimizations

- Async/await for I/O operations
- Thread pool execution for CPU-intensive preprocessing
- Batch processing support (future)
- Model caching on startup
- Efficient image resizing with PIL/OpenCV

## Next Steps

1. **Integrate Real Models**: Replace placeholder inference with actual PyTorch/TensorFlow models
2. **Database Integration**: Add PostgreSQL for patient records and prediction history
3. **Caching**: Implement Redis for session management
4. **Monitoring**: Add Prometheus metrics and logging
5. **Testing**: Write unit and integration tests
6. **Docker**: Containerize the application

## Development Notes

- Current implementation uses mock predictions for development
- Uncomment ML library dependencies in `requirements.txt` when ready
- Update model paths in `.env` to point to actual checkpoint files
- Implement proper database authentication before production deployment
