# German Drug Store Sales Prediction

A production-ready machine learning project to forecast daily sales for **Rossmann**, one of the largest drug store chains in Germany with over 3,000 stores across 7 European countries.

---

## Problem Statement

Store managers need reliable sales forecasts up to **6 weeks in advance** to plan staffing, inventory, and promotions. This project builds predictive models that leverage historical sales, promotions, competition, and calendar features to generate accurate daily sales predictions for each store.

## Dataset

| File | Description | Records |
|------|-------------|---------|
| `train.csv` | Historical daily sales (Jan 2013 – Jul 2015) | 1,017,209 |
| `test.csv` | Future dates requiring prediction | 41,088 |
| `store.csv` | Store-level metadata (type, competition, promos) | 1,115 |

**Source:** [Kaggle — Rossmann Store Sales](https://www.kaggle.com/c/rossmann-store-sales)

## Project Structure

```
german-drug-store-sales-prediction/
|
|-- data/
|   |-- raw/              # Original, immutable datasets
|   |-- interim/          # Intermediate transformed data
|   |-- processed/        # Final, model-ready datasets
|
|-- notebooks/            # Jupyter notebooks for exploration & analysis
|   |-- 01_data_understanding.ipynb
|
|-- src/                  # Source code (Python package)
|   |-- data/             # Data loading & preprocessing scripts
|   |-- features/         # Feature engineering pipelines
|   |-- models/           # Model training, evaluation & prediction
|   |-- visualization/    # Plotting & reporting utilities
|
|-- models/               # Trained & serialized model artifacts
|-- reports/              # Generated analysis reports
|   |-- figures/          # Saved plots and visualizations
|
|-- requirements.txt      # Python dependencies
|-- README.md             # This file
|-- .gitignore            # Git ignore rules
```

## Quick Start

```bash
# 1. Clone the repository
git clone <repo-url>
cd german-drug-store-sales-prediction

# 2. Create and activate virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Linux/Mac

# 3. Install dependencies
pip install -r requirements.txt

# 4. Place raw data files in data/raw/
#    (train.csv, test.csv, store.csv from Kaggle)

# 5. Launch Jupyter
jupyter notebook
```

## ML Pipeline

| Stage | Script / Notebook | Description |
|-------|-------------------|-------------|
| 1. Data Understanding | `notebooks/01_data_understanding.ipynb` | EDA, distributions, missing values |
| 2. Preprocessing | `src/data/make_dataset.py` | Cleaning, imputation, merging |
| 3. Feature Engineering | `src/features/build_features.py` | Date, competition, promo features |
| 4. Model Training | `src/models/train_model.py` | XGBoost / LightGBM training |
| 5. Evaluation | `src/models/evaluate_model.py` | RMSPE, cross-validation |
| 6. Prediction | `src/models/predict_model.py` | Generate test set predictions |

## Key Features Engineered

- **Temporal:** Year, Month, Day, DayOfWeek, WeekOfYear, IsWeekend
- **Competition:** CompetitionOpen (months since competitor opened)
- **Promotions:** PromoOpen (weeks in Promo2), IsPromo2Month
- **Categorical:** StoreType (OHE), Assortment (ordinal), StateHoliday (label)

## Tech Stack

| Category | Tools |
|----------|-------|
| Language | Python 3.10+ |
| ML | scikit-learn, XGBoost, LightGBM |
| Data | pandas, NumPy |
| Viz | matplotlib, seaborn |
| MLOps | MLflow |
| Notebooks | Jupyter |

## Evaluation Metric

**RMSPE** (Root Mean Square Percentage Error) — the official Kaggle competition metric:

$$RMSPE = \sqrt{\frac{1}{n} \sum_{i=1}^{n} \left( \frac{y_i - \hat{y}_i}{y_i} \right)^2}$$

## License

This project is for educational and research purposes.

---

*Built following the [Cookiecutter Data Science](https://drivendata.github.io/cookiecutter-data-science/) project structure.*
