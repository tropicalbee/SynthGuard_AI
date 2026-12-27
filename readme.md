<div align="center">

# SynthGuard AI

**Detect the unreal.**

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
![Python 3.11+](https://img.shields.io/badge/Python-3.11%2B-3776AB)
![PyTorch](https://img.shields.io/badge/PyTorch-ResNet--50-EE4C2C)
![Streamlit](https://img.shields.io/badge/App-Streamlit-FF4B4B)
![CIFAKE](https://img.shields.io/badge/Dataset-CIFAKE-555555)

</div>

SynthGuard AI guesses whether an image is a real photo or was made by an AI image generator. You upload an image in a small web app, and a ResNet-50 model labels it FAKE or REAL and shows how confident it is. It runs on your own computer and doesn't need a GPU.

- In the training notebook, the model got 97.3% of 20,000 test images right.
- A prediction takes well under a second on a laptop CPU.
- The app shows the confidence, the time taken, the extra memory used and the raw model output for every image.
- Images are read in memory. The app doesn't save them.
- The trained weights are in this repo, so there is nothing else to download.

The model was trained on CIFAKE, a dataset of 32x32 real and AI-generated images.

## Contents

| Understand it | Use it | Go deeper |
| --- | --- | --- |
| [Examples](#examples) | [Quickstart](#quickstart) | [Training](#training) |
| [How it works](#how-it-works) | [Using the app](#using-the-app) | [Project files](#project-files) |
| [Results](#results) | | [Dataset credits](#dataset-credits) |

## Examples

These images are in the repo, so you can try them yourself.

| | Image | Size | True label | Model says | Confidence |
| --- | --- | --- | --- | --- | --- |
| <img src="fake%201.jpg" alt="Sample AI-generated image 1" width="96"> | `fake 1.jpg` | 32x32 | FAKE | FAKE | 99.99% |
| <img src="real%201.jpg" alt="Sample real image 1" width="96"> | `real 1.jpg` | 32x32 | REAL | REAL | 100.00% |

The model also gets the other four 32x32 samples right.

## How it works

1. The app opens the image, converts it to RGB and applies the rotation stored by phone cameras.
2. The image is resized to 224x224 and normalized with the ImageNet mean and standard deviation.
3. A ResNet-50 with a two-class output layer scores it as FAKE or REAL.
4. Softmax turns the scores into probabilities. The higher one is the label, and its value is the confidence.

## Results

These numbers come from the saved output of the training notebook, on the 20,000 CIFAKE test images (10,000 of each class).

| | Predicted FAKE | Predicted REAL |
| --- | --- | --- |
| True label FAKE | 9,824 | 176 |
| True label REAL | 371 | 9,629 |

| Metric | FAKE | REAL |
| --- | --- | --- |
| Precision | 96.4% | 98.2% |
| Recall | 98.2% | 96.3% |

Overall accuracy is 97.3%.

## Quickstart

You need Python 3.11 or newer. The clone includes the 94 MB weights file.

```bash
git clone https://github.com/tropicalbee/SynthGuard_AI.git
cd SynthGuard_AI
python -m venv venv
source venv/bin/activate            # Windows PowerShell: venv\Scripts\Activate.ps1
pip install -r requirements.txt
streamlit run app.py
```

Streamlit opens the app in your browser, normally at http://localhost:8501. Run the command from the project folder, because the app looks for `real_vs_ai_model.pth` there.

## Using the app

Upload a JPG, PNG or WEBP file. The image appears on the left and the report on the right:

| Part of the report | What it means |
| --- | --- |
| Classification | AI-Generated Media (FAKE) or Authentic Photograph (REAL) |
| Model Confidence | The probability the model gives its own answer |
| Inference Latency | How long the prediction took |
| Memory Overhead | Extra memory used during the prediction |
| View Raw Tensor Data | The raw scores and both probabilities |

## Training

The [notebook](deepfake-image-detector-using-resnet-50-transfer%20%281%29.ipynb) was run on Kaggle with an NVIDIA T4 GPU.

| Setting | Value |
| --- | --- |
| Dataset | [CIFAKE](https://www.kaggle.com/datasets/birdy654/cifake-real-and-ai-generated-synthetic-images), 100,000 training and 20,000 test images |
| Starting point | ResNet-50 with ImageNet weights |
| Layers trained in the notebook | The last block (`layer4`) and the output layer |
| Input size | 224x224, with random horizontal flips |
| Optimizer | Adam, learning rate 3e-5 |
| Batch size | 64 |
| Epochs | 6 |

The notebook also tries to tell which of seven generators made an image, using Tiny GenImage. That experiment isn't part of the app.

To run the notebook, add both datasets to a Kaggle notebook with a GPU. `requirements.txt` covers the app only.

## Project files

| File | What it is |
| --- | --- |
| `app.py` | The Streamlit app |
| `real_vs_ai_model.pth` | The trained weights the app loads |
| `deepfake-image-detector-using-resnet-50-transfer (1).ipynb` | Training, evaluation and speed tests |
| `requirements.txt` | Pinned packages for the app |
| `fake *.jpg`, `real *.jpg` | Sample images to try |

## Dataset credits

- Real images: Krizhevsky, A., & Hinton, G. (2009). Learning multiple layers of features from tiny images.
- Fake images: Bird, J.J. and Lotfi, A., 2024. CIFAKE: Image Classification and Explainable Identification of AI-Generated Synthetic Images. IEEE Access.

## License

Apache License 2.0. See [LICENSE](LICENSE).

---

<div align="center">

If you find it useful, drop a star. Got an idea? Open a PR.

**Author:** [tropicalbee](https://github.com/tropicalbee)

</div>
