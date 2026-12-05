# 🌾 AgriSmart AI — Smart Farming Platform

> AI-powered precision agriculture: detect crop diseases from leaf photos, predict irrigation needs from live soil sensors, and see your whole field as an interactive 3D grid.

AgriSmart AI helps farmers make data-driven decisions. Upload leaf or drone images and the platform identifies diseases grid-by-grid with treatment and dosage advice; plug in an Arduino soil-moisture sensor and an XGBoost model predicts how much to irrigate; everything comes together in a 3D farm visualisation — available in **English and Kannada (ಕನ್ನಡ)**.

<p align="left">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-black?logo=next.js">
  <img alt="React Three Fiber" src="https://img.shields.io/badge/3D-React%20Three%20Fiber-000000?logo=three.js">
  <img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi&logoColor=white">
  <img alt="TensorFlow" src="https://img.shields.io/badge/TensorFlow-EfficientNetB1-FF6F00?logo=tensorflow&logoColor=white">
  <img alt="XGBoost" src="https://img.shields.io/badge/XGBoost-irrigation-337AB7">
  <img alt="Gemini" src="https://img.shields.io/badge/Google-Gemini%20Vision-8E75B2?logo=googlegemini&logoColor=white">
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-Postgres-3FCF8E?logo=supabase&logoColor=white">
</p>

---

## ✨ Features

| | Module | How it works |
|---|---|---|
| 🐛 | **Pest & disease detection** | Leaf images classified by an **EfficientNetB1** CNN (15 plant/disease classes) and **Gemini Vision**, which also returns remedies with dosage and application method |
| 💧 | **Smart irrigation** | Arduino soil-moisture readings + weather → **XGBoost** model predicts irrigation in mm/day |
| 🦗 | **Pest-risk model** | Brown planthopper (BPH) risk model trained on Karnataka field data |
| 🌱 | **Fertilizer analysis** | Soil/crop image analysis with NPK recommendations |
| 🚁 | **Drone analysis** | Bulk upload of grid imagery (with client-side compression) for field-wide scans |
| 📊 | **Field quality** | Per-grid health assessment combining disease, irrigation, fertilizer and pesticide needs |
| 🗺️ | **3D farm visualisation** | Instanced 3D grid of the farm coloured by health, built with React Three Fiber |
| 🌐 | **Bilingual UI** | English and Kannada, with an onboarding flow to configure your farm |

## 🏗️ Architecture

```mermaid
flowchart LR
    subgraph Field
      A[Arduino soil sensor] -- serial --> B
    end
    subgraph Backend [FastAPI backend :8000]
      B[Sensor reader] --> X[XGBoost<br/>irrigation model]
      R[/api/farms routes/] --> G[Gemini Vision<br/>disease + remedy]
      R --> E[EfficientNetB1<br/>leaf classifier]
    end
    F[Next.js frontend :3000] -- REST --> R
    F -- REST --> X
    R --> S[(Supabase<br/>DB + Storage)]
```

## 🛠️ Tech Stack

**Frontend (`hackolympics-frontend/`)** — Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, React Three Fiber + Drei (Three.js), Zustand, Axios, browser-image-compression

**Backend (`hackolympics-backend/`)** — FastAPI, Uvicorn, TensorFlow/Keras, XGBoost, scikit-learn, pandas, Google Generative AI (Gemini), Supabase, PySerial, Pillow

## 📁 Project Structure

```
ai-smart-farming-platform/
├── hackolympics-frontend/
│   └── src/
│       ├── app/dashboard/        # irrigation, fertilizer, pest-detection, drone, farm-viz, field-quality
│       ├── components/farm/      # 3D scene: FarmScene, FarmGridInstanced, CameraController, InfoPanel
│       ├── components/landing/   # Landing page sections
│       ├── store/                # Zustand stores (farm, onboarding, visualisation, language)
│       └── lib/                  # API client, Gemini helper, translations
│
└── hackolympics-backend/
    ├── main.py                   # FastAPI app: sensor ingest, irrigation prediction, farm routes
    ├── routes/farm.py            # Farm creation, image upload, grid-wise disease insights
    ├── models/diseasemodel.py    # Gemini Vision disease + remedy prediction
    ├── plantdisease/             # EfficientNetB1 inference + Gradio demo app
    ├── models/efficientnetb1_plant_final.weights.h5
    ├── xgb_irrigation_model.pkl  # Irrigation model
    ├── karnataka_bph_only_model.pkl  # Pest-risk model
    ├── datacleaning.ipynb, pestmodel.ipynb   # Training notebooks
    ├── karnataka_irrigation_dataset.csv, pest.csv
    └── ard.py                    # Minimal Arduino serial reader
```

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- Python 3.10+
- A [Google Gemini API key](https://aistudio.google.com/app/apikey)
- A [Supabase](https://supabase.com) project (optional — farm/grid routes need it)
- Arduino with a soil-moisture sensor (optional — sensor data can also be POSTed manually)

### 1. Backend

```bash
cd hackolympics-backend
python -m venv .venv
.venv\Scripts\activate          # Windows
# source .venv/bin/activate     # macOS / Linux

pip install -r requirements.txt
pip install tensorflow pyserial  # used by main.py, not yet in requirements.txt

# create .env (see below), then:
uvicorn main:app --reload --port 8000
```

Interactive API docs: **http://localhost:8000/docs**

> The Arduino is expected on `COM6` at 9600 baud — change it in `main.py` for your machine. The server still runs if no board is connected.

### 2. Frontend

```bash
cd hackolympics-frontend
npm install
cp .env.example .env.local      # then fill in your keys
npm run dev
```

Open **http://localhost:3000**.

### 3. (Optional) Plant-disease demo UI

```bash
cd hackolympics-backend/plantdisease
pip install -r requirements.txt
python app.py                   # Gradio interface for the EfficientNetB1 classifier
```

## 🔑 Environment Variables

**`hackolympics-backend/.env`**

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Google Gemini API key |
| `PUBLIC_SUPABASE_URL` | Supabase project URL |
| `PUBLIC_SUPABASE_KEY` | Supabase anon key |

**`hackolympics-frontend/.env.local`**

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | Backend URL, e.g. `http://localhost:8000` |
| `NEXT_PUBLIC_FASTAPI_URL` | Backend URL used by some pages (same value) |
| `NEXT_PUBLIC_GEMINI_API_KEY` | Gemini key for client-side analysis |
| `NEXT_PUBLIC_GEMINI_MODEL` | *(optional)* Gemini model name |

## 📡 API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Health check |
| `GET` | `/sensor` | Latest soil-moisture / temperature / humidity reading |
| `POST` | `/sensor` | Submit a sensor reading (triggers a new irrigation prediction) |
| `GET` | `/predict` | Latest irrigation prediction (mm/day) |
| `POST` | `/api/farms` | Create a farm (id, name, crop, size, dimensions) |
| `POST` | `/api/farms/{farm_id}/upload-images` | Upload overview images |
| `POST` | `/api/farms/{farm_id}/upload-leaf-grid` | Upload leaf images with grid positions → disease detection per grid |
| `GET` | `/api/farms/{farm_id}/grids` | Grid-wise insights: disease, severity, fertilizer, irrigation, pesticide, remedy |

Example sensor payload:

```json
{ "soil_moisture_percent": 45.2, "temperature": 28.5, "humidity": 65.0 }
```

## 🧠 Models

| Model | File | Purpose |
|---|---|---|
| EfficientNetB1 (Keras) | `models/efficientnetb1_plant_final.weights.h5` | Leaf disease classification — pepper, potato and tomato, 15 classes ([`class_names.json`](hackolympics-backend/class_names.json)) |
| XGBoost regressor | `xgb_irrigation_model.pkl` | Irrigation requirement from soil moisture + weather |
| BPH risk model | `karnataka_bph_only_model.pkl` | Brown planthopper pest-risk prediction |
| Gemini Vision | API | Open-ended disease diagnosis and remedy text |

Training notebooks: [`datacleaning.ipynb`](hackolympics-backend/datacleaning.ipynb) and [`pestmodel.ipynb`](hackolympics-backend/pestmodel.ipynb).

## 👥 Credits

Built at **Hackolympics 2026**.
