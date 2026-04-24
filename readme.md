# SynthGuard AI — Detect the unreal

SynthGuard AI is a deep learning-based forensic tool designed to detect synthetic media and AI-generated images. It identifies microscopic, frequency-domain pixel anomalies inherent to Generative AI models such as Diffusion and GANs.

## Overview
As generative models become increasingly advanced, traditional digital forensics (EXIF analysis, Error Level Analysis) often fail. SynthGuard AI operates at the pixel-noise level using a fully unfrozen, fine-tuned ResNet-50 architecture. It was trained on 100,000 images and can run inference on standard consumer hardware in under 400 milliseconds.

## Key Features
**Deep Feature Extraction:** 50-layer ResNet-50 with 25 million unfrozen parameters focused on synthetic noise textures.  
**Local CPU Deployment:** Optimized for standard consumer hardware; no dedicated GPU required for inference.  
**Hardware Telemetry:** Real-time tracking of inference latency and RAM memory overhead during scans.  
**EXIF Correction:** Automatic handling of smartphone rotation metadata.  
**Stateless Processing:** All processing occurs in volatile memory for absolute user privacy.

## Dataset & Performance
**Dataset:** CIFAKE  
**Volume:** 120,000 Images (100k Training / 20k Testing)  
**Hardware:** Dual NVIDIA Tesla T4 GPUs (Training)

| Metric | Evaluation Value |
|--------|-----------------|
| Global Accuracy | **98.0%** |
| FAKE Class Precision | **0.99** |
| Area Under Curve (AUC) | **0.99** |

## Technology Stack
### Machine Learning
PyTorch & Torchvision  
ResNet-50 Architecture  
Scikit-Learn (Metrics)

### Frontend & Logic
Streamlit  
Pillow (PIL) & NumPy  
Psutil (Telemetry)

## Installation
### Clone the repository
```bash
git clone https://github.com/tropicalbee/SynthGuard_AI.git
cd SynthGuard_AI 
```

## Install dependencies
```bash
pip install -r requirements.txt
```

## Download Model Weights

Place `real_vs_ai_model.pth` in the project root alongside `app.py`.

## Usage

Run the following command to start the local web interface:

```bash
streamlit run app.py
```
## Limitations

**High-Resolution Domain Shift:** Trained on 32x32 upscaled images; extremely high-resolution 4K DSLR photos may experience a domain shift during compression.

## Author

[@tropicalbee](https://github.com/tropicalbee)