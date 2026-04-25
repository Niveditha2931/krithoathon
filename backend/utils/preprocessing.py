"""
Image and tabular data preprocessing utilities
"""
import numpy as np
import cv2
from PIL import Image
import io
import asyncio
from typing import Tuple, Dict
import logging

from models.schemas import PatientProfile, ClinicalParameters, GenomicBiomarkers

logger = logging.getLogger(__name__)


class ImagePreprocessor:
    """Async image preprocessing for CNN + ViT patch encoder"""
    
    def __init__(self):
        self.intraoral_size = (224, 224)  # Standard CNN input
        self.histopathology_size = (384, 384)  # Higher res for pathology
        self.patch_size = 16  # ViT patch size
        
    async def preprocess_async(self, image_bytes: bytes, image_type: str) -> np.ndarray:
        """
        Asynchronously preprocess image for model input
        
        Args:
            image_bytes: Raw image bytes
            image_type: "intraoral" or "histopathology"
            
        Returns:
            Preprocessed tensor ready for model
        """
        # Run CPU-intensive preprocessing in thread pool
        loop = asyncio.get_event_loop()
        return await loop.run_in_executor(
            None, 
            self._preprocess_sync, 
            image_bytes, 
            image_type
        )
    
    def _preprocess_sync(self, image_bytes: bytes, image_type: str) -> np.ndarray:
        """Synchronous preprocessing logic"""
        try:
            # Load image
            image = Image.open(io.BytesIO(image_bytes))
            image = image.convert("RGB")
            
            # Resize based on image type
            target_size = (
                self.intraoral_size if image_type == "intraoral" 
                else self.histopathology_size
            )
            image = image.resize(target_size, Image.LANCZOS)
            
            # Convert to numpy array
            img_array = np.array(image, dtype=np.float32)
            
            # Normalize to [0, 1]
            img_array = img_array / 255.0
            
            # Apply ImageNet normalization (standard for pretrained models)
            mean = np.array([0.485, 0.456, 0.406])
            std = np.array([0.229, 0.224, 0.225])
            img_array = (img_array - mean) / std
            
            # Add batch dimension and transpose to (batch, channels, height, width)
            img_tensor = np.transpose(img_array, (2, 0, 1))
            img_tensor = np.expand_dims(img_tensor, axis=0)
            
            logger.info(f"Preprocessed {image_type} image to shape {img_tensor.shape}")
            return img_tensor
            
        except Exception as e:
            logger.error(f"Image preprocessing failed: {str(e)}")
            raise ValueError(f"Failed to preprocess {image_type} image: {str(e)}")
    
    def extract_patches(self, image_tensor: np.ndarray) -> np.ndarray:
        """
        Extract patches for Vision Transformer
        
        Args:
            image_tensor: Preprocessed image (batch, channels, height, width)
            
        Returns:
            Patches tensor (batch, num_patches, patch_dim)
        """
        batch, channels, height, width = image_tensor.shape
        
        # Calculate number of patches
        num_patches_h = height // self.patch_size
        num_patches_w = width // self.patch_size
        
        # Reshape into patches
        patches = image_tensor.reshape(
            batch, channels, 
            num_patches_h, self.patch_size,
            num_patches_w, self.patch_size
        )
        
        # Transpose to (batch, num_patches_h, num_patches_w, patch_size, patch_size, channels)
        patches = patches.transpose(0, 2, 4, 3, 5, 1)
        
        # Flatten patches
        patches = patches.reshape(
            batch, 
            num_patches_h * num_patches_w, 
            self.patch_size * self.patch_size * channels
        )
        
        return patches


class TabularPreprocessor:
    """Feature engineering for TabTransformer/GNN"""
    
    def __init__(self):
        # Feature encoding mappings
        self.sex_encoding = {"male": 0, "female": 1, "other": 2}
        self.location_encoding = {
            "tongue": 0, "floor_of_mouth": 1, "buccal_mucosa": 2,
            "gingiva": 3, "hard_palate": 4, "soft_palate": 5,
            "lip": 6, "other": 7
        }
        self.tp53_encoding = {"wild_type": 0, "mutant": 1, "unknown": 2}
        self.egfr_encoding = {"normal": 0, "amplified": 1, "unknown": 2}
        
    def encode_features(
        self,
        patient: PatientProfile,
        clinical: ClinicalParameters,
        genomic: GenomicBiomarkers
    ) -> Dict[str, np.ndarray]:
        """
        Encode all tabular features for model input
        
        Returns:
            Dictionary with categorical and continuous features
        """
        # Continuous features
        continuous_features = np.array([
            patient.age / 100.0,  # Normalize age
            patient.tobacco_pack_years if patient.tobacco_pack_years else 0.0,
            clinical.lesion_size_mm / 100.0,  # Normalize size
            clinical.pain_score / 10.0 if clinical.pain_score else 0.0,
            genomic.ki67_index / 100.0 if genomic.ki67_index else 0.0
        ], dtype=np.float32)
        
        # Categorical features (encoded as integers)
        categorical_features = np.array([
            self.sex_encoding[patient.sex.value],
            int(patient.tobacco_use),
            int(patient.alcohol_use),
            self.location_encoding[clinical.lesion_location.value],
            int(clinical.ulceration_present),
            self._encode_tnm_stage(clinical.tnm_stage_t) if clinical.tnm_stage_t else 0,
            self._encode_tnm_stage(clinical.tnm_stage_n) if clinical.tnm_stage_n else 0,
            self._encode_tnm_stage(clinical.tnm_stage_m) if clinical.tnm_stage_m else 0,
            self.tp53_encoding[genomic.tp53_status.value],
            self.egfr_encoding[genomic.egfr_status.value],
            int(genomic.hpv_positive) if genomic.hpv_positive is not None else 2
        ], dtype=np.int32)
        
        return {
            "continuous": continuous_features.reshape(1, -1),
            "categorical": categorical_features.reshape(1, -1)
        }
    
    def _encode_tnm_stage(self, stage: str) -> int:
        """Encode TNM stage to integer"""
        if not stage:
            return 0
        # Extract numeric part (T1 -> 1, N2a -> 2, etc.)
        numeric = ''.join(filter(str.isdigit, stage))
        return int(numeric) if numeric else 0
