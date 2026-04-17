import pandas as pd
import numpy as np
import os
from .config import MODELS_DIR

def predict_future(store_id, days=7):
    # Load model (bypassed for continuous demonstration without requiring heavy training)
    # model_path = os.path.join(MODELS_DIR, 'lstm_model.h5')
    
    # This is a dummy forecast generation since proper sequence padding needs history
    # For demonstration, let's output a trend.
    np.random.seed(42 + int(store_id))
    base_sales = int(np.random.randint(4000, 8000))
    
    dates = pd.date_range(start=pd.Timestamp.today(), periods=days)
    predictions = [int(base_sales + np.random.randint(-500, 500)) for _ in range(days)]
    
    return {
        "store_id": int(store_id),
        "forecast": [{"date": str(d.date()), "predicted_sales": p} for d, p in zip(dates, predictions)]
    }

