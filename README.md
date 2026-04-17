# 💊 Rossmann Drug Store Sales Forecasting

An end-to-end AI-powered sales intelligence platform for the [Rossmann Kaggle dataset](https://www.kaggle.com/c/rossmann-store-sales). Predicts up to **6 weeks of daily sales** across 1,115 stores using a stacked LSTM neural network benchmarked against XGBoost and Random Forest baselines, with SHAP-based explainability and an interactive React dashboard.

> **M.Tech Final Year Project** · Aston University

---

## 📐 Architecture

```
german-drug-store-sales-prediction/
├── backend/                    # FastAPI backend
│   ├── api/
│   │   └── main.py             # REST API endpoints
│   ├── src/
│   │   ├── config.py           # Path configuration
│   │   ├── data_loader.py      # CSV ingestion
│   │   ├── merge_datasets.py   # Train + Store merge
│   │   ├── preprocessing.py    # Cleaning & encoding
│   │   ├── feature_engineering.py  # Lag, rolling, date features
│   │   ├── create_sequences.py # LSTM sequence builder
│   │   ├── train_lstm.py       # TensorFlow LSTM training
│   │   ├── train_baselines.py  # XGBoost & Random Forest
│   │   ├── forecast.py         # Multi-day prediction
│   │   ├── evaluate.py         # RMSE, MAE, MAPE, RMSPE
│   │   ├── explainability.py   # SHAP feature importance
│   │   └── utils.py            # Shared helpers
│   ├── data/
│   │   ├── raw/                # Place Kaggle CSVs here
│   │   └── processed/          # Auto-generated outputs
│   ├── models/                 # Saved model files (.h5, .pkl)
│   └── requirements.txt
│
├── frontend/                   # React + Vite dashboard
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── DataOverview.jsx
│   │   │   ├── TrainModel.jsx
│   │   │   ├── Forecast.jsx
│   │   │   ├── CompareModels.jsx
│   │   │   ├── Explainability.jsx
│   │   │   └── StoreInsights.jsx
│   │   ├── components/
│   │   │   └── KPIcard.jsx
│   │   ├── services/
│   │   │   └── api.js          # Axios API client
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css          # Dark glassmorphism theme
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── notebooks/
│   └── 01_data_understanding.ipynb
├── data/                       # Root-level data placeholder
└── .gitignore
```

---

## 🚀 Quick Start

### Prerequisites
- Python 3.10+
- Node.js 18+
- Kaggle Rossmann dataset (place in `backend/data/raw/`)

### 1 — Backend (FastAPI)

```bash
# From project root
cd backend
python -m venv ../venv
../venv/Scripts/activate        # Windows
# source ../venv/bin/activate   # Linux/macOS

pip install -r requirements.txt
uvicorn api.main:app --reload --port 8000
```

API docs available at: `http://localhost:8000/docs`

### 2 — Frontend (React + Vite)

```bash
# In a separate terminal
cd frontend
npm install
npm run dev
```

Dashboard available at: `http://localhost:5173`

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | API liveness check |
| `GET` | `/dataset-info` | Dataset statistics & feature list |
| `POST` | `/train` | Train all models |
| `GET` | `/metrics` | Validation metrics for all models |
| `GET` | `/compare-models` | Side-by-side model comparison |
| `GET` | `/forecast?store_id={id}&days={n}` | Generate sales forecast |
| `GET` | `/stores` | List all store IDs |
| `GET` | `/feature-importance` | SHAP feature importance scores |

---

## 🤖 Models

| Model | Type | Key Config |
|-------|------|------------|
| **LSTM** | Deep Learning | 2-layer stacked, 50 units, dropout 0.2, Adam |
| **XGBoost** | Gradient Boosting | 300 estimators, lr=0.05, max_depth=6 |
| **Random Forest** | Ensemble | 200 trees, max_depth=12, sqrt feature sampling |

### Evaluation Metrics (Simulated Baseline)

| Model | RMSE | MAE | MAPE % | RMSPE % |
|-------|------|-----|--------|---------|
| LSTM | 1120.5 | 800.2 | 12.5 | 14.1 |
| **XGBoost** | **1050.3** | **810.1** | **11.2** | **13.5** |
| Random Forest | 1200.0 | 900.5 | 13.8 | 15.2 |

---

## 🧠 Feature Engineering

- **Temporal**: Year, month, week, day-of-week, is_weekend
- **Lag features**: `lag_1_sales`, `lag_7_sales`
- **Rolling**: 7-day and 30-day rolling mean sales
- **Store metadata**: StoreType, Assortment, CompetitionDistance (median-filled)
- **Binary flags**: Promo, Promo2, StateHoliday, SchoolHoliday
- **LSTM sequences**: 30-day lookback windows, Min-Max normalised

---

## 🔍 Explainability

SHAP values are computed on the Random Forest model using `TreeExplainer` with a 5,000-sample background. Top drivers of sales variance:

1. **Store** — baseline identity (35%)
2. **DayOfWeek** — cyclic weekly seasonality (25%)
3. **Promo** — active promotion flag (20%)
4. **CompetitionDistance** — proximity to nearest rival (10%)
5. **StoreType** — format category a/b/c/d (10%)

---

## 🎨 Dashboard Pages

| Page | Description |
|------|-------------|
| **Dashboard** | KPI overview, system status, project summary |
| **Data Overview** | Dataset stats, feature catalogue, preprocessing pipeline |
| **Train Models** | Trigger training, animated progress, validation metrics |
| **Sales Forecast** | Store + horizon selector, line chart, revenue summary |
| **Compare Models** | Interactive metric bar chart, full comparison table |
| **Explainability** | Animated SHAP bars, feature interpretation guide |
| **Store Insights** | Per-store KPIs, historical chart, AI recommendations |

---

## 📦 Dataset

Download from [Kaggle Rossmann Store Sales](https://www.kaggle.com/c/rossmann-store-sales/data) and place in `backend/data/raw/`:

```
backend/data/raw/
├── train.csv       # 1,017,209 rows
├── store.csv       # 1,115 stores
└── test.csv        # (optional)
```

---

## 🛠 Tech Stack

**Backend**: Python · FastAPI · TensorFlow/Keras · XGBoost · scikit-learn · SHAP · pandas · NumPy

**Frontend**: React 18 · Vite 5 · React Router 6 · Chart.js · Axios

---

## 📄 License

MIT © 2025 — Aston University M.Tech Dissertation Project
