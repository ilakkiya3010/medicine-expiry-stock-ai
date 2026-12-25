import joblib
import pandas as pd

# Load trained model
model = joblib.load("medicine_stock_model.pkl")

# Get today's date
today = pd.Timestamp.today()

# Prepare input data
input_data = pd.DataFrame([{
    "Day": today.day,
    "Month": today.month,
    "Year": today.year,
    "Weekday": today.day_of_week
}])

# Predict medicine sales
prediction = model.predict(input_data)

print("Medicine Category: N02BE")
print("Predicted Sales:", round(prediction[0], 2))