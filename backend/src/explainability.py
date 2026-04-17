import shap
import pandas as pd
import joblib
import os
import matplotlib.pyplot as plt
from .config import MODELS_DIR, OUTPUTS_DIR

def run_shap_analysis(X_train):
    rf_path = os.path.join(MODELS_DIR, 'rf_model.pkl')
    if not os.path.exists(rf_path):
        return {"error": "Random Forest model required for SHAP."}
        
    model = joblib.load(rf_path)
    
    # Use TreeExplainer for Random Forest
    explainer = shap.TreeExplainer(model)
    
    # use a subset to be fast
    X_sample = X_train.sample(n=min(100, len(X_train)), random_state=42) if len(X_train) > 100 else X_train
    shap_values = explainer.shap_values(X_sample)
    
    # Calculate mean absolute shap value per feature
    feature_importance = pd.DataFrame({
        'feature': X_sample.columns,
        'importance': np.abs(shap_values).mean(axis=0)
    }).sort_values('importance', ascending=False)
    
    return feature_importance.to_dict(orient='records')
