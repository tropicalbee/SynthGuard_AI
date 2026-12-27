<div align="center">

<img src="assets/logo.svg" alt="SynthGuard AI logo" width="84" height="84">

# SynthGuard AI

**Detect the unreal.**

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-63d79d?labelColor=0b0f0d)](LICENSE)
![Python 3.11+](https://img.shields.io/badge/Python-3.11%2B-63d79d?labelColor=0b0f0d)
![Model: ConvNeXt-Tiny](https://img.shields.io/badge/Model-ConvNeXt--Tiny-63d79d?labelColor=0b0f0d)
![Test accuracy: 98.70%](https://img.shields.io/badge/Test_accuracy-98.70%25-63d79d?labelColor=0b0f0d)
![Dataset: CIFAKE](https://img.shields.io/badge/Dataset-CIFAKE-63d79d?labelColor=0b0f0d)

<img src="assets/app.png" alt="The app after checking a tiny picture of a horse. The answer is AI-made, 99.6% sure, and a bar shows the score at the AI-made end." width="100%">

</div>

SynthGuard AI checks whether a very small image is a real photo or was made by an AI image generator. You drop an image into a page on your own computer, and a ConvNeXt-Tiny model answers Real photo, AI-made or Not sure. It doesn't need a GPU or an internet connection.

- It got 98.70% of 20,000 test images right, up from 97.22% for the first version of the recipe.
- On blurred, compressed and otherwise damaged copies of those images it got 95.26% right, up from 82.99%.
- It says Not sure when it is less than 92.2% sure, so it doesn't have to guess.
- Images are read in memory. The app doesn't save them.
- The trained model is in this repo, so there is nothing else to download.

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
| <img src="fake%201.jpg" alt="Sample AI-generated image 1" width="96"> | `fake 1.jpg` | 32x32 | AI-made | AI-made | 99.59% |
| <img src="real%201.jpg" alt="Sample real image 1" width="96"> | `real 1.jpg` | 32x32 | Real photo | Real photo | 97.11% |

The model also gets the other four 32x32 samples right. All six are on the app's page, ready to click.

## How it works

1. The app opens the image, applies the rotation stored by phone cameras and converts it to RGB.
2. An image that isn't 32x32 is cropped to a square and resized to 32x32, the size the model was trained on.
3. The image is enlarged to 224x224 and normalized with the ImageNet mean and standard deviation.
4. ConvNeXt-Tiny scores it as FAKE or REAL. The scores are divided by a temperature of 2.0, which makes the confidence more honest, and softmax turns them into probabilities.
5. If the higher probability is at least 92.2%, the app shows that answer. Otherwise it says Not sure.

## Results

Eight approaches were compared on the 20,000 CIFAKE test images (10,000 of each class). "Damaged" is the average over five kinds of damage: blur, shrinking, JPEG compression, noise and low contrast.

| Approach | Clean images | Damaged images |
| --- | --- | --- |
| Logistic regression, no neural network | 75.52% | 56.95% |
| ResNet-50, last block trained (the first version) | 97.22% | 82.99% |
| ResNet-50, every layer trained | 98.09% | 82.22% |
| ResNet-50, better training settings | 98.77% | 81.36% |
| ResNet-50, also trained on damaged images | 98.51% | 93.92% |
| **ConvNeXt-Tiny, also trained on damaged images (used in the app)** | **98.70%** | **95.26%** |
| Small ResNet-18 that reads 32x32 directly | 97.90% | 93.77% |
| The last three models combined | 98.86% | 95.34% |

ConvNeXt-Tiny is the single model that did best on 10,000 images held back from training, counting clean and damaged images equally. The test images played no part in that choice. Trained a second time from a different random start, it scored 98.63% on clean images and 94.65% on damaged ones.

These are the first version and the final model side by side, on clean images:

| | First version | Final model |
| --- | --- | --- |
| Mistakes in 20,000 | 555 | 259 |
| AI images found | 98.03% | 99.25% |
| Real photos recognised | 96.42% | 98.16% |
| AI images found at 1% false alarms | 93.39% | 98.65% |

With the Not sure answer switched on, the app answers 93.9% of the clean test images, and 99.81% of those answers are right.

## Quickstart

You need Python 3.11 or newer. The clone includes the 53 MB model.

```bash
git clone https://github.com/tropicalbee/SynthGuard_AI.git
cd SynthGuard_AI
python -m venv venv
source venv/bin/activate            # Windows PowerShell: venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

The app opens in your browser at http://127.0.0.1:8000. Press Ctrl+C in the terminal to stop it.

## Using the app

Drop a JPG, PNG or WEBP file on the page, paste one, or click a sample. Files can be up to 10 MB.

This is what a doubtful image looks like. The model leaned towards AI-made for this real photo of a plane, but at 91.5% it wasn't sure enough to say so.

<img src="assets/not-sure.png" alt="The app after checking a tiny photo of a plane. The answer is Not sure, 91.5% sure but it needs 92.2%, and the bar shows the score just outside the AI-made end." width="85%">

| Part of the page | What it means |
| --- | --- |
| The large answer | Real photo, AI-made or Not sure |
| The bar | Where the image scored between AI-made and Real photo, with both cut-offs drawn to scale |
| AI-made and Real photo | The probability of each |
| Time | How long the check took |

For an image that isn't 32x32, the app also shows the 32x32 version the model saw and tells you not to rely on the answer.

## Training

The [notebook](notebooks/synthguard-ai-experiments-with-different-methods.ipynb) was run on Kaggle with an NVIDIA T4 GPU. These are the settings of the final model.

| Setting | Value |
| --- | --- |
| Dataset | [CIFAKE](https://www.kaggle.com/datasets/birdy654/cifake-real-and-ai-generated-synthetic-images) |
| Images | 89,434 for training, 10,000 for validation, 20,000 for the final test |
| Near-copies removed | 566 training images that almost matched a validation or test image |
| Starting point | ConvNeXt-Tiny with ImageNet weights, every layer trained |
| Input size | 32x32 enlarged to 224x224, with random flips and small shifts |
| Damaged training images | Three in five: JPEG compression, blur or shrinking |
| Optimizer | AdamW, learning rate 1e-4, with a warm-up and cosine schedule |
| Batch size | 128 |
| Epochs | 6, about 39 minutes |

To run it yourself, add CIFAKE to a Kaggle notebook with a GPU. `requirements.txt` covers the app only.

## Project files

| File | What it is |
| --- | --- |
| `app.py` | The app: a small local server and the model code |
| `static/` | The app's page and its font |
| `assets/` | The logo and the screenshots on this page |
| `models/` | The trained model and its settings |
| `notebooks/` | Every experiment, with its output |
| `results/` | The result tables and charts |
| `website/` | The project website, built with React and Vite |
| `requirements.txt` | Pinned packages for the app |
| `fake *.jpg`, `real *.jpg` | The sample images |
| `experiments/` | The original ResNet-50 model and its notebook. The app doesn't use them. |

## Dataset credits

- Real images: Krizhevsky, A., & Hinton, G. (2009). Learning multiple layers of features from tiny images.
- Fake images: Bird, J.J. and Lotfi, A., 2024. CIFAKE: Image Classification and Explainable Identification of AI-Generated Synthetic Images. IEEE Access.

## License

Apache License 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE). If you redistribute SynthGuard AI or build on it, keep the NOTICE file. The Geist font in `static/` has its own [license](static/geist-license.txt), the SIL Open Font License 1.1.

---

<div align="center">

If you find it useful, drop a star. Got an idea? Open a PR.

**Author:** [tropicalbee](https://github.com/tropicalbee)

</div>
