import pandas as pd
import numpy as np

def preprocess_data(df):
    """Handles missing values and date parsing."""
    # Convert Date to datetime wrapper
    df['Date'] = pd.to_datetime(df['Date'])
    
    # Fill missing values
    if 'CompetitionDistance' in df.columns:
        df['CompetitionDistance'] = df['CompetitionDistance'].fillna(df['CompetitionDistance'].median())
    
    # Fill mode for categorical
    for col in ['CompetitionOpenSinceMonth', 'CompetitionOpenSinceYear', 'Promo2SinceWeek', 'Promo2SinceYear', 'PromoInterval']:
        if col in df.columns:
            df[col] = df[col].fillna(0)
    
    # Handle state holiday mapping
    if 'StateHoliday' in df.columns:
        df['StateHoliday'] = df['StateHoliday'].replace({0: '0', 'a': '1', 'b': '2', 'c': '3'})
        df['StateHoliday'] = df['StateHoliday'].astype(int)
        
    return df
