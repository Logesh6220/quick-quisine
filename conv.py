import csv
import json

# Define the file names
csv_file_path = 'dataset1.csv'
json_file_path = 'data.json'

# Read the CSV and add it to a dictionary
data = []
with open(csv_file_path, mode='r') as csv_file:
    csv_reader = csv.DictReader(csv_file)
    for row in csv_reader:
        data.append(row)

# Write the dictionary to a JSON file
with open(json_file_path, mode='w') as json_file:
    json.dump(data, json_file, indent=4)

print(f"CSV data has been successfully converted to {json_file_path}")
