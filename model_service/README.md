# ML Model Service (Docker)

This is the Dockerized ML model service that runs the heavy AI models for oral cancer prediction.

## Architecture

The model service is **separate from the FastAPI backend** to:
- Isolate heavy ML dependencies (PyTorch, TensorFlow, etc.)
- Enable independent scaling
- Allow GPU acceleration without affecting the API service
- Simplify deployment and updates

## Directory Structure

```
model_service/
├── app.py                  # Flask service for model inference
├── Dockerfile              # Docker image definition
├── docker-compose.yml      # Docker Compose configuration
├── requirements.txt        # Python dependencies (ML libraries)
├── models/                 # Model weights directory (create this)
│   ├── cnn_encoder.pth
│   ├── vit_encoder/
│   ├── tab_transformer.pth
│   └── fusion_layer.pth
└── README.md
```

## Setup Instructions

### 1. Prepare Model Weights

Create a `models/` directory and place your trained model weights:

```bash
mkdir -p models
```

Copy your model files:
```
models/
├── cnn_encoder.pth          # CNN encoder weights
├── vit_encoder/             # ViT model directory
├── tab_transformer.pth      # TabTransformer weights
└── fusion_layer.pth         # Cross-attention fusion weights
```

### 2. Build Docker Image

```bash
# Build the image
docker build -t oral-cancer-model-service .

# Or use docker-compose
docker-compose build
```

### 3. Run the Container

**Option A: Using docker-compose (Recommended)**
```bash
docker-compose up -d
```

**Option B: Using docker run**
```bash
docker run -d \
  --name oral-cancer-model-service \
  -p 5000:5000 \
  -v $(pwd)/models:/models:ro \
  oral-cancer-model-service
```

**Option C: With GPU support (NVIDIA)**
```bash
docker run -d \
  --name oral-cancer-model-service \
  --gpus all \
  -p 5000:5000 \
  -v $(pwd)/models:/models:ro \
  oral-cancer-model-service
```

### 4. Verify Service is Running

```bash
# Check health
curl http://localhost:5000/health

# Expected response:
{
  "status": "healthy",
  "models_loaded": true,
  "models": {
    "cnn_encoder": true,
    "vit_encoder": true,
    "tab_transformer": true,
    "fusion_layer": true
  },
  "version": "1.0.0"
}
```

## API Endpoints

### POST /predict

Receives preprocessed tensors and returns predictions with explanations.

**Request Format:**
```json
{
  "intraoral_image": {
    "data": "base64_encoded_numpy_array",
    "shape": [1, 3, 224, 224],
    "dtype": "float32"
  },
  "histopathology_image": {...},
  "continuous_features": {...},
  "categorical_features": {...},
  "return_explanations": true
}
```

**Response Format:**
```json
{
  "score": 0.87,
  "confidence": 0.74,
  "shap_values": [...],
  "gradcam_intraoral": {...},
  "gradcam_histopathology": {...},
  "modality_contributions": {...},
  "risk_factors": [...]
}
```

### GET /health

Health check endpoint.

## Integration with FastAPI Backend

The FastAPI backend (running on port 8000) communicates with this service via HTTP:

```
User Request → FastAPI (port 8000) → Model Service (port 5000) → Response
```

**FastAPI Backend:**
- Handles user authentication
- Validates input data
- Preprocesses images
- Sends to model service
- Formats final response

**Model Service (Docker):**
- Loads ML models
- Runs inference
- Computes SHAP values
- Generates Grad-CAM heatmaps

## Environment Variables

Configure in `docker-compose.yml` or pass to `docker run`:

- `MODEL_PATH`: Path to model weights (default: `/models`)
- `FLASK_ENV`: Flask environment (default: `production`)

## Development Mode

For development with auto-reload:

```bash
# Mount the app.py file
docker run -d \
  -p 5000:5000 \
  -v $(pwd)/models:/models:ro \
  -v $(pwd)/app.py:/app/app.py \
  -e FLASK_ENV=development \
  oral-cancer-model-service
```

## Integrating Your Actual Models

### Step 1: Update `app.py` - Load Models

Replace the placeholder in `load_models()`:

```python
def load_models():
    import torch
    from transformers import ViTModel
    
    # Load CNN encoder
    models["cnn_encoder"] = torch.load("/models/cnn_encoder.pth")
    models["cnn_encoder"].eval()
    
    # Load ViT encoder
    models["vit_encoder"] = ViTModel.from_pretrained("/models/vit_encoder")
    models["vit_encoder"].eval()
    
    # Load TabTransformer
    models["tab_transformer"] = torch.load("/models/tab_transformer.pth")
    models["tab_transformer"].eval()
    
    # Load Fusion layer
    models["fusion_layer"] = torch.load("/models/fusion_layer.pth")
    models["fusion_layer"].eval()
    
    # Initialize SHAP
    import shap
    models["shap_explainer"] = shap.DeepExplainer(
        models["fusion_layer"], 
        background_data
    )
```

### Step 2: Update `predict()` - Run Inference

Replace the mock inference:

```python
import torch

def predict():
    # ... decode inputs ...
    
    with torch.no_grad():
        # CNN features
        intra_tensor = torch.from_numpy(intraoral_image)
        histo_tensor = torch.from_numpy(histopathology_image)
        
        cnn_feat_intra = models["cnn_encoder"](intra_tensor)
        cnn_feat_histo = models["cnn_encoder"](histo_tensor)
        
        # ViT features
        vit_feat_intra = models["vit_encoder"](intra_tensor).last_hidden_state
        vit_feat_histo = models["vit_encoder"](histo_tensor).last_hidden_state
        
        # TabTransformer
        tab_feat = models["tab_transformer"](
            torch.from_numpy(continuous_features),
            torch.from_numpy(categorical_features)
        )
        
        # Fusion
        fused = models["fusion_layer"](
            cnn_feat_intra, cnn_feat_histo,
            vit_feat_intra, vit_feat_histo,
            tab_feat
        )
        
        # Final prediction
        diagnosis_score = torch.sigmoid(fused).item()
```

### Step 3: Update `requirements.txt`

Uncomment the ML libraries:

```txt
torch==2.1.2
torchvision==0.16.2
transformers==4.36.2
shap==0.44.0
pytorch-grad-cam==1.4.8
```

### Step 4: Rebuild and Deploy

```bash
docker-compose down
docker-compose build
docker-compose up -d
```

## Monitoring

View logs:
```bash
docker-compose logs -f model-service
```

Check resource usage:
```bash
docker stats oral-cancer-model-service
```

## Troubleshooting

**Service not starting:**
- Check logs: `docker-compose logs model-service`
- Verify model files exist in `models/` directory
- Ensure port 5000 is not in use

**Out of memory:**
- Reduce batch size in inference
- Increase Docker memory limit in `docker-compose.yml`
- Use model quantization

**Slow inference:**
- Enable GPU support with `--gpus all`
- Use model optimization (TorchScript, ONNX)
- Implement batch processing

## Production Deployment

For production:

1. Use a reverse proxy (Nginx) in front of the service
2. Enable HTTPS
3. Set up monitoring (Prometheus + Grafana)
4. Configure auto-restart policies
5. Use Kubernetes for orchestration (optional)

## Next Steps

1. Copy your trained model weights to `models/` directory
2. Update `app.py` with actual model loading code
3. Uncomment ML dependencies in `requirements.txt`
4. Build and run the Docker container
5. Test with the FastAPI backend
