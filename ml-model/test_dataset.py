
import pandas as pd

# Load medicine sales dataset
data = pd.read_csv("salesdaily.csv")

# Display first 5 records
print("\nFIRST 5 RECORDS:")
print(data.head())

# Display column names
print("\nDATASET COLUMNS:")
print(data.columns.tolist())

# Display dataset information
print("\nDATASET INFORMATION:")
print(data.info())

# Display number of rows and columns
print("\nDATASET SHAPE:")
print(data.shape)
