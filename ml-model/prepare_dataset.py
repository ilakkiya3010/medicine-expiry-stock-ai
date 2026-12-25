import pandas as pd

# Load dataset
data = pd.read_csv("salesdaily.csv")

# Convert date column
data["datum"] = pd.to_datetime(data["datum"])

# Sort records by date
data = data.sort_values("datum")

# Check missing values
print("Missing Values:")
print(data.isnull().sum())

# Check medicine sales columns
medicine_columns = [
    "M01AB", "M01AE", "N02BA", "N02BE",
    "N05B", "N05C", "R03", "R06"
]

# Display total sales for each category
print("\nTotal Sales:")
print(data[medicine_columns].sum())

# Save cleaned dataset
data.to_csv("cleaned_sales.csv", index=False)

print("\nDataset preparation completed!")