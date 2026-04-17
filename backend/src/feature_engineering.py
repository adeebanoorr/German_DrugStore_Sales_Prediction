import pandas as pd
from sklearn.preprocessing import LabelEncoder

def create_features(df):
    """Extracts date features and encodes categorical variables."""
    # Date features
    df['Year'] = df['Date'].dt.year
    df['Month'] = df['Date'].dt.month
    df['Day'] = df['Date'].dt.day
    df['WeekOfYear'] = df['Date'].dt.isocalendar().week.astype(int)
    
    # Categorical Encoding
    le = LabelEncoder()
    df['StoreType'] = le.fit_transform(df['StoreType'].astype(str))
    df['Assortment'] = le.fit_transform(df['Assortment'].astype(str))
    
    # Drop unnecessary columns
    df = df.drop(['Date', 'Customers'], axis=1, errors='ignore') # Ignore customers as it's not in test
    
    return df
