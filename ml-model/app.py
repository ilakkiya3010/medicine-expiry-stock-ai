from flask import Flask, jsonify
import pandas as pd
import joblib
from datetime import date

app = Flask(__name__)

MEDICINES = [
    "M01AB", "M01AE", "N02BA", "N02BE",
    "N05B", "N05C", "R03", "R06"
]

@app.route("/predict", methods=["GET"])
def predict():

    today = date.today()

    input_data = pd.DataFrame([{
        "Day": today.day,
        "Month": today.month,
        "Year": today.year,
        "Weekday": today.weekday()
    }])

    results = []

    for medicine in MEDICINES:

        model = joblib.load(
            f"models/{medicine}_model.pkl"
        )

        prediction = model.predict(input_data)[0]

        results.append({
            "medicineCategory": medicine,
            "predictedSales": round(float(prediction), 2)
        })

    return jsonify(results)


@app.route("/", methods=["GET"])
def home():
    return "Medicine ML Prediction API is Running!"


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)