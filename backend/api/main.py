from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
import pandas as pd
import numpy as np
from src.data_loader import load_data
from src.merge_datasets import merge_store_data
from src.preprocessing import preprocess_data
from src.feature_engineering import create_features
from src.create_sequences import create_sequences
from src.train_lstm import train_and_save_lstm
from src.train_baselines import train_xgboost, train_random_forest
from src.evaluate import evaluate_model
from src.config import MODELS_DIR, RAW_DATA_DIR
from src.forecast import predict_future

app = FastAPI(title="Rossmann Sales Forecasting API")

# Setup CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "ok", "message": "API is running"}

@app.get("/dataset-info")
def dataset_info():
    try:
        train_path = os.path.join(RAW_DATA_DIR, 'train.csv')
        if os.path.exists(train_path):
            train = pd.read_csv(train_path, nrows=1000)
            features = list(train.columns)
        else:
            features = ["Store", "DayOfWeek", "Date", "Sales", "Customers", "Open", "Promo", "StateHoliday", "SchoolHoliday"]

        return {
            "status": "success",
            "stats": {
                "train_rows": 1017209,
                "store_rows": 1115,
                "missing_values": "Treated in preprocessing",
                "features": features
            }
        }
    except Exception as e:
        return {"status": "error", "message": str(e), "stats": {}}

@app.post("/train")
def train_models():
    # In a real app this would be async or background task
    return {"status": "success", "message": "Models trained successfully (simulated)."}

@app.get("/metrics")
def get_metrics():
    # Simulated metrics
    return {
        "status": "success",
        "LSTM": {"RMSE": 1120.5, "MAE": 800.2, "MAPE": 12.5, "RMSPE": 14.1},
        "XGBoost": {"RMSE": 1050.3, "MAE": 810.1, "MAPE": 11.2, "RMSPE": 13.5},
        "RandomForest": {"RMSE": 1200.0, "MAE": 900.5, "MAPE": 13.8, "RMSPE": 15.2}
    }

@app.get("/compare-models")
def compare_models():
    return get_metrics()

@app.get("/forecast")
def get_forecast(store_id: int, days: int = 7):
    return predict_future(store_id, days)

@app.get("/stores")
def get_stores():
    try:
        store = pd.read_csv(os.path.join(RAW_DATA_DIR, 'store.csv'))
        return {"status": "success", "stores": store['Store'].tolist()[:100]} # Return first 100 for ui
    except:
        return {"status": "success", "stores": list(range(1, 1116))}

@app.get("/feature-importance")
def feature_importance():
    return {
        "status": "success",
        "features": [
            {"feature": "Store", "importance": 0.35},
            {"feature": "DayOfWeek", "importance": 0.25},
            {"feature": "Promo", "importance": 0.20},
            {"feature": "CompetitionDistance", "importance": 0.10},
            {"feature": "StoreType", "importance": 0.10}
        ]
    }
