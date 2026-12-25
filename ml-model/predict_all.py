import pandas as pd
import joblib

from datetime import date

today = date.today()

input_data = pd.DataFrame([{
    "Day": today.day,
    "Month": today.month,
    "Year": today.year,
    "Weekday": today.weekday()
}])

medicine_columns = [
    "M01AB", "M01AE", "N02BA", "N02BE",
    "N05B", "N05C", "R03", "R06"
]

print("\n===== MEDICINE SALES PREDICTION =====")

for medicine in medicine_columns:

    model = joblib.load(f"models/{medicine}_model.pkl")

    prediction = model.predict(input_data)[0]

    print(f"{medicine} Predicted Sales: {prediction:.2f}")

print("\nPrediction Completed!")