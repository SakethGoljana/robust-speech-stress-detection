# Robust Real-World Stress Detection from Speech

A sophisticated, end-to-end full-stack artificial intelligence application that classifies human speech into "Stressed" or "Not Stressed" using a PyTorch Attention-Based deep learning model.

## Features

*   **Modern Interactive Frontend:** Built on React + Vite + Tailwind CSS featuring glassmorphism cards and visually striking gradient typography.
*   **Deep Learning Heart:** A hybrid CNN + Bidirectional LSTM + Attention Mechanism model implemented in PyTorch processes audio and accurately estimates stress confidence levels.
*   **Audio Processing:** Extracts MFCCs, Mel Spectrograms, and Chroma sequences using `Librosa`.
*   **Scalable Backend APIs:** Microservice architecture with a Node.js/Express router to interface with the PyTorch Python Flask server and MongoDB.
*   **Kaggle AI Integration:** Integrated automatic dataset downloads directly from Kaggle for training.

## Architecture

1.  **Frontend (React):** Listens for audio via an upload form, visualizes results and confidence bounds.
2.  **Backend (Node.js):** Uses `Multer` to securely parse incoming files. Forwards audio streams via `Axios`/`FormData` to the internal API and saves inference results into MongoDB Atlas.
3.  **ML API (Flask/Python):** Receives pure audio payloads, pads/truncates, extracts temporal-spatial features, feeds them to the PyTorch neural network, and returns a binary label and confidence scalar.

## Environment Setup Requirements

*   **Node.js:** v18 or later
*   **Python:** 3.8 to 3.11
*   **MongoDB:** Local instance on port `27017` or Atlas URI.
*   **Kaggle API Token:** Place `kaggle.json` inside your `%USERPROFILE%\.kaggle\` (Windows) or `~/.kaggle/` (Linux/Mac) before running dataset downloads.

## 🚀 Execution Instructions

### 1. Python ML Module Configuration (`/ml-model`)

```bash
cd ml-model
# Keep dependencies isolated, using a virtual environment is recommended
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate # Linux/Mac

# Install ML Dependencies
pip install -r requirements.txt

# Download Dataset (Requires Kaggle API)
python download_dataset.py

# Preprocess Data
python preprocess.py

# Train the custom Attention network
python train.py

# Start ML Flask Server
python app.py
```
*The Flask server natively mounts on `http://localhost:5001/predict`*

### 2. NodeJS Server Configuration (`/backend`)

```bash
cd backend
npm install
npm run dev
```
*The Express server natively mounts on `http://localhost:5000/`*
*(Creates a default MongoDB database `stress-detection` at `localhost:27017` unless `MONGODB_URI` env varies)*

### 3. React SPA Client Configuration (`/frontend`)

```bash
cd frontend
npm install
npm run dev
```
*Client GUI native binds to `http://localhost:5173/`*

---

> Built with ❤️ for Advanced Audio Machine Learning Research
