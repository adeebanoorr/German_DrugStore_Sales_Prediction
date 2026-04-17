import pandas as pd
from .data_loader import load_data

def merge_store_data(train, store, test):
    """Merges train and test data with store details."""
    train_merged = pd.merge(train, store, on='Store', how='left')
    test_merged = pd.merge(test, store, on='Store', how='left')
    return train_merged, test_merged

if __name__ == "__main__":
    train, store, test = load_data()
    if train is not None:
        train_merged, test_merged = merge_store_data(train, store, test)
        print("Data merged successfully.")
