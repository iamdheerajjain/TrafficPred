from flask import Flask, jsonify, request, render_template, send_from_directory
from flask_cors import CORS
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.svm import SVR
import joblib
import math
import os
from geopy.distance import geodesic

app = Flask(__name__, static_folder='dist')
CORS(app)  # Enable CORS for all routes

# Sample data for training models (in a real app, this would come from a database)
sample_data = {
    'date': pd.date_range('2023-01-01', periods=1000, freq='D'),
    'day_of_week': np.random.randint(0, 7, 1000),
    'coded_day': np.random.randint(1, 8, 1000),
    'zone': np.random.randint(1, 5, 1000),
    'temperature': np.random.uniform(-10, 40, 1000),
    'traffic_level': np.random.randint(1, 6, 1000)  # 1-5 scale
}

# Create DataFrame
df = pd.DataFrame(sample_data)

# Feature engineering
df['month'] = df['date'].dt.month
df['is_weekend'] = df['day_of_week'].apply(lambda x: 1 if x >= 5 else 0)

# Features and target
features = ['day_of_week', 'coded_day', 'zone', 'temperature', 'month', 'is_weekend']
X = df[features]
y = df['traffic_level']

# Train models
rf_model = RandomForestRegressor(n_estimators=100, random_state=42)
svr_model = SVR(kernel='rbf', C=100, gamma=0.1)

rf_model.fit(X, y)
svr_model.fit(X, y)

# Save models
joblib.dump(rf_model, 'rf_model.pkl')
joblib.dump(svr_model, 'svr_model.pkl')

# Load models
rf_model = joblib.load('rf_model.pkl')
svr_model = joblib.load('svr_model.pkl')

def calculate_distance(lat1, lon1, lat2, lon2):
    """Calculate distance between two points in kilometers"""
    coords_1 = (lat1, lon1)
    coords_2 = (lat2, lon2)
    return geodesic(coords_1, coords_2).kilometers

def estimate_travel_time(distance, vehicle_type, traffic_level, weather_condition):
    """Estimate travel time based on distance, vehicle type, traffic, and weather"""
    # Base time per km in minutes
    base_time = {
        'car': 3,
        'truck': 5,
        'motorcycle': 2,
        'bus': 4
    }.get(vehicle_type, 3)
    
    # Traffic multiplier
    traffic_multiplier = {
        1: 0.8,  # Very light traffic
        2: 0.9,  # Light traffic
        3: 1.0,  # Moderate traffic
        4: 1.3,  # Heavy traffic
        5: 1.7   # Very heavy traffic
    }.get(traffic_level, 1.0)
    
    # Weather multiplier
    weather_multiplier = {
        'sunny': 1.0,
        'cloudy': 1.1,
        'rainy': 1.4,
        'snowy': 1.8
    }.get(weather_condition, 1.0)
    
    return distance * base_time * traffic_multiplier * weather_multiplier

def calculate_fuel_efficiency(vehicle_type, distance, traffic_level):
    """Calculate fuel efficiency based on vehicle type and conditions"""
    # Base efficiency in km/liter
    base_efficiency = {
        'car': 12,
        'truck': 6,
        'motorcycle': 25,
        'bus': 4
    }.get(vehicle_type, 10)
    
    # Traffic impact on fuel efficiency
    traffic_impact = {
        1: 1.1,  # Better efficiency in light traffic
        2: 1.05,
        3: 1.0,  # Baseline
        4: 0.85, # Worse efficiency in heavy traffic
        5: 0.7   # Much worse in very heavy traffic
    }.get(traffic_level, 1.0)
    
    return (base_efficiency * traffic_impact)

@app.route('/')
def index():
    """Serve the frontend application"""
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    """Serve static files"""
    if os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, 'index.html')

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'healthy'})

@app.route('/api/predict/traffic', methods=['POST'])
def predict_traffic():
    """Predict traffic level based on input features"""
    try:
        data = request.get_json()
        
        # Extract features
        day_of_week = data.get('day_of_week', 1)
        coded_day = data.get('coded_day', 1)
        zone = data.get('zone', 1)
        temperature = data.get('temperature', 20)
        month = data.get('month', 6)
        is_weekend = data.get('is_weekend', 0)
        weather = data.get('weather', 'sunny')
        
        # Prepare features for prediction
        features = np.array([[day_of_week, coded_day, zone, temperature, month, is_weekend]])
        
        # Make predictions
        rf_prediction = rf_model.predict(features)[0]
        svr_prediction = svr_model.predict(features)[0]
        
        # Average predictions
        avg_prediction = (rf_prediction + svr_prediction) / 2
        
        # Adjust based on weather
        weather_adjustment = {
            'sunny': 0,
            'cloudy': 0.1,
            'rainy': 0.3,
            'snowy': 0.5
        }.get(weather, 0)
        
        adjusted_prediction = avg_prediction + weather_adjustment
        # Ensure prediction is within bounds
        adjusted_prediction = max(1, min(5, adjusted_prediction))
        
        return jsonify({
            'predicted_traffic_level': round(adjusted_prediction, 2),
            'models_used': ['RandomForest', 'SVR'],
            'confidence': 0.85  # Simulated confidence score
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/api/route/optimize', methods=['POST'])
def optimize_route():
    """Optimize route and provide estimates"""
    try:
        data = request.get_json()
        
        origin_lat = data.get('origin_lat')
        origin_lng = data.get('origin_lng')
        dest_lat = data.get('dest_lat')
        dest_lng = data.get('dest_lng')
        vehicle_type = data.get('vehicle_type', 'car')
        weather_condition = data.get('weather', 'sunny')
        
        if None in [origin_lat, origin_lng, dest_lat, dest_lng]:
            return jsonify({'error': 'Missing coordinate data'}), 400
        
        # Calculate distance
        distance = calculate_distance(origin_lat, origin_lng, dest_lat, dest_lng)
        
        # Predict traffic for this route
        # In a real app, we'd use actual location data to determine zone, etc.
        sample_features = np.array([[1, 1, 1, 20, 6, 0]])  # Sample features
        traffic_level = (rf_model.predict(sample_features)[0] + svr_model.predict(sample_features)[0]) / 2
        traffic_level = max(1, min(5, traffic_level))
        
        # Estimate travel time
        travel_time = estimate_travel_time(distance, vehicle_type, int(round(traffic_level)), weather_condition)
        
        # Calculate fuel efficiency
        fuel_efficiency = calculate_fuel_efficiency(vehicle_type, distance, int(round(traffic_level)))
        fuel_needed = distance / fuel_efficiency
        
        return jsonify({
            'distance_km': round(distance, 2),
            'estimated_travel_time_min': round(travel_time, 0),
            'fuel_needed_liters': round(fuel_needed, 2),
            'predicted_traffic_level': round(traffic_level, 2),
            'fuel_efficiency_km_per_liter': round(fuel_efficiency, 2)
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)