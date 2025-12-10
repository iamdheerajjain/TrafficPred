import requests
import json

url = 'http://127.0.0.1:5000/api/predict/traffic'
data = {
    'day_of_week': 1,
    'coded_day': 1,
    'zone': 1,
    'temperature': 20,
    'month': 6,
    'is_weekend': 0,
    'weather': 'sunny'
}

try:
    response = requests.post(url, json=data)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Error: {e}")
