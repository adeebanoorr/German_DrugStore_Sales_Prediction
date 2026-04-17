import pandas as pd
import os
from .config import RAW_DATA_DIR

def load_data():
    """Loads raw CSV data."""
    try:
        train = pd.read_csv(os.path.join(RAW_DATA_DIR, 'train.csv'), low_memory=False)
        store = pd.read_csv(os.path.join(RAW_DATA_DIR, 'store.csv'))
        test = pd.read_csv(os.path.join(RAW_DATA_DIR, 'test.csv'))
        return train, store, test
    except FileNotFoundError as e:
        print(f"Error loading data: {e}")
        return None, None, None
