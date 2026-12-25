import pandas as pd
import joblib
import os

from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error

data = pd.read_csv("cleaned_sales.csv")

data["datum"] = pd.to_datetime(data["datum"])

data["Day"] = data["datum"].dt.day
data["Month"] = data["datum"].dt.month
data["Year"] = data["datum"].dt.year
data["Weekday"] = data["datum"].dt.day_of_week

X = data[["Day", "Month", "Year", "Weekday"]]

medicine_columns = [
    "M01AB", "M01AE", "N02BA", "N02BE",
    "N05B", "N05C", "R03", "R06"
]

os.makedirs("models", exist_ok=True)

for medicine in medicine_columns:

    y = data[medicine]

    split_index = int(len(data) * 0.8)

    X_train = X.iloc[:split_index]
    X_test = X.iloc[split_index:]

    y_train = y.iloc[:split_index]
    y_test = y.iloc[split_index:]

    model = RandomForestRegressor(
        n_estimators=100,
        random_state=42
    )

    model.fit(X_train, y_train)

    predictions = model.predict(X_test)

    mae = mean_absolute_error(y_test, predictions)

    joblib.dump(model, f"models/{medicine}_model.pkl")

    print("\nMedicine:", medicine)
    print("MAE:", round(mae, 2))
    print("Model saved!")

print("\nALL 8 MODELS TRAINED SUCCESSFULLY!")