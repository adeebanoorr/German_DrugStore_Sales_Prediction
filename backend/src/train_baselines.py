from xgboost import XGBRegressor
from sklearn.ensemble import RandomForestRegressor
import joblib
import os
from .config import MODELS_DIR

def train_xgboost(X_train, y_train):
    model = XGBRegressor(n_estimators=100, learning_rate=0.1, random_state=42)
    model.fit(X_train, y_train)
    joblib.dump(model, os.path.join(MODELS_DIR, 'xgboost_model.pkl'))
    return model

def train_random_forest(X_train, y_train):
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    joblib.dump(model, os.path.join(MODELS_DIR, 'rf_model.pkl'))
    return model
