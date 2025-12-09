# Traffic Prediction and Route Optimization System

A comprehensive web application that provides traffic prediction and route optimization with real-time considerations for weather, vehicle type, and traffic conditions.

## Features

1. **Distance Calculation**: Calculates the shortest distance between any two locations
2. **Travel Time Estimation**: Estimates travel time with real-time traffic considerations
3. **Fuel Efficiency Calculations**: Computes fuel consumption based on vehicle type and route conditions
4. **Weather Integration**: Factors in weather conditions that affect travel times and route recommendations
5. **Theme Switching**: Supports both light and dark UI modes
6. **Interactive Map Visualization**: Displays routes and traffic patterns on an interactive map

## Tech Stack

### Frontend

- React with Vite
- Leaflet for interactive maps
- CSS Modules for styling

### Backend

- Python Flask
- Scikit-learn for machine learning models
- Pandas and NumPy for data processing
- Geopy for geographic calculations

## Installation

### Prerequisites

- Node.js (v14 or higher)
- Python (v3.8 or higher)
- npm or yarn

### Frontend Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Backend Setup

```bash
# Create virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Start Flask server
python app.py
```

## Usage

1. Start both the frontend and backend servers
2. Open your browser and navigate to `http://localhost:3000`
3. Enter origin and destination locations
4. Select vehicle type and weather conditions
5. View optimized routes with travel time and fuel estimates
6. Check traffic predictions for specific locations and times

## API Endpoints

### GET `/api/health`

Health check endpoint

### POST `/api/predict/traffic`

Predict traffic levels based on input features

Request body:

```json
{
  "day_of_week": 1,
  "coded_day": 1,
  "zone": 1,
  "temperature": 20,
  "month": 6,
  "is_weekend": 0,
  "weather": "sunny"
}
```

### POST `/api/route/optimize`

Optimize route and provide travel estimates

Request body:

```json
{
  "origin_lat": 40.7128,
  "origin_lng": -74.006,
  "dest_lat": 41.8781,
  "dest_lng": -87.6298,
  "vehicle_type": "car",
  "weather": "sunny"
}
```

## Machine Learning Models

The system uses two machine learning models for traffic prediction:

1. **Random Forest Regressor**: Ensemble learning method for robust predictions
2. **Support Vector Regression (SVR)**: Kernel-based regression for non-linear patterns

Features used for training:

- Day of week
- Coded day
- Zone (weather-coded)
- Temperature
- Month
- Weekend indicator

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
