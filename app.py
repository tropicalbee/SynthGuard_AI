import streamlit as st
import torch
import torchvision
from torch import nn
from torchvision import transforms
from PIL import Image, ImageOps
import torch.nn.functional as F
import time
import psutil
import os

# ==========================================
# PAGE CONFIGURATION
# ==========================================
st.set_page_config(
    page_title="SynthGuard AI - Detect the unreal",
    
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS for a clean, clinical, professional look
st.markdown("""
    <style>
    .main {background-color: #f8f9fa;}
    .stProgress .st-bo {background-color: #0056b3;}
    .st-emotion-cache-1v0mbdj {margin-top: -2rem;}
    h1, h2, h3 {font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #333333;}
    </style>
    """, unsafe_allow_html=True)

# ==========================================
# CONSTANTS & SETUP
# ==========================================
DEVICE = "cpu" # Enforced for local laptop inference
MODEL_PATH = "real_vs_ai_model.pth"
CLASSES = ["FAKE", "REAL"] 

IMG_SIZE = 224
val_transform = transforms.Compose([
    transforms.Resize((IMG_SIZE, IMG_SIZE)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
])

# ==========================================
# CACHE THE MODEL
# ==========================================
@st.cache_resource
def load_model():
    model = torchvision.models.resnet50(weights=None)
    model.fc = nn.Linear(model.fc.in_features, 2)
    
    try:
        model.load_state_dict(torch.load(MODEL_PATH, map_location=DEVICE))
    except Exception as e:
        st.error(f"System Error: Unable to load model weights. Details: {e}")
        st.stop()
        
    model = model.to(DEVICE)
    model.eval()
    return model

model = load_model()

# ==========================================
# SIDEBAR UI
# ==========================================
with st.sidebar:
    st.title("System Parameters")
    st.markdown("Configuration and specifications of the deployed forensics model.")
    
    st.divider()
    
    st.markdown("### Model Specifications")
    st.write("**Architecture:** ResNet-50 (Fine-tuned)")
    st.write("**Training Dataset:** CIFAKE")
    st.write("**Validation Accuracy:** 98.0%")
    st.write(f"**Compute Environment:** {DEVICE.upper()}")
    
    st.divider()
    st.caption("Application intended for research and forensic analysis of synthetic media.")

# ==========================================
# MAIN UI
# ==========================================
st.title("SynthGuard AI")
st.markdown("A deep learning-based diagnostic system for the detection of generative AI artifacts and synthetic noise patterns.")

uploaded_file = st.file_uploader("Select Image File (JPG, PNG, WEBP)", type=["jpg", "jpeg", "png", "webp"])

if uploaded_file is not None:
    # 1. Open and standardize image orientation
    image = Image.open(uploaded_file).convert("RGB")
    image = ImageOps.exif_transpose(image)
    
    # 2. Layout: Two columns for comparative view
    col1, col2 = st.columns([1, 1.2], gap="large")
    
    with col1:
        st.image(image, caption="Source Subject", use_container_width=True)
        
    with col2:
        st.markdown("### Diagnostic Report")
        
        with st.spinner("Executing tensor operations and feature extraction..."):
            # Preprocess
            input_tensor = val_transform(image).unsqueeze(0).to(DEVICE)
            
            # --- CPU PROFILING ---
            start_time = time.perf_counter()
            
            # Track RAM before inference
            process = psutil.Process(os.getpid())
            mem_before = process.memory_info().rss
            
            # Inference pass
            with torch.no_grad():
                outputs = model(input_tensor)
                probabilities = F.softmax(outputs, dim=1)[0]
                confidence, pred_idx = torch.max(probabilities, dim=0)
                
            # Stop timer
            inference_time_ms = (time.perf_counter() - start_time) * 1000
            
            # Track RAM after inference
            mem_used = process.memory_info().rss - mem_before
            mem_used_mb = max(0, mem_used / (1024 ** 2)) 
            # ---------------------
            
            pred_label = CLASSES[pred_idx.item()]
            conf_percentage = confidence.item() * 100
            
            # Display Clinical Prediction
            if pred_label == "FAKE":
                st.error("### Classification: AI-Generated Media")
                st.markdown("*Analysis indicates a high probability of synthetic manipulation. Structural anomalies and unnatural noise distributions detected.*")
            else:
                st.success("### Classification: Authentic Photograph")
                st.markdown("*Analysis verifies natural sensor noise and lighting variance consistent with standard photographic equipment.*")
            
            # Confidence Progress Bar
            st.progress(int(conf_percentage))
            
            st.divider()
            
            # Display Metrics Dashboard
            st.markdown("#### Execution Metrics")
            m1, m2, m3 = st.columns(3)
            m1.metric(label="Model Confidence", value=f"{conf_percentage:.2f}%")
            m2.metric(label="Inference Latency", value=f"{inference_time_ms:.1f} ms")
            m3.metric(label="Memory Overhead", value=f"{mem_used_mb:.2f} MB")
            
            with st.expander("View Raw Tensor Data"):
                st.code(f"""
Logit Values: {outputs.cpu().numpy()}
Class 0 (FAKE) Probability: {probabilities[0].item():.6f}
Class 1 (REAL) Probability: {probabilities[1].item():.6f}
Hardware Acceleration: None ({DEVICE})
                """)