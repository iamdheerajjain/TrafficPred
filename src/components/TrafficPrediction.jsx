import React, { useState } from "react";
import axios from "axios";
import "./TrafficPrediction.css";

const TrafficPrediction = ({ predictions, setPredictions }) => {
  const [formData, setFormData] = useState({
    city: "Bengaluru",
    day_of_week: 1,
    coded_day: 1,
    zone: 1,
    temperature: 20,
    month: 6,
    is_weekend: 0,
    weather: "sunny",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const cityCoords = {
    Bengaluru: [12.9716, 77.5946],
    Chennai: [13.0827, 80.2707],
    Mumbai: [19.076, 72.8777],
    Delhi: [28.7041, 77.1025],
    Hyderabad: [17.385, 78.4867],
    Kolkata: [22.5726, 88.3639],
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "weather" || name === "city" ? value : Number(value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // In a real app, we would use the actual backend URL
      // For development, we'll use the proxy or direct URL
      const response = await axios.post("/api/predict/traffic", formData);
      
      const newPrediction = {
        id: Date.now(),
        location: `${formData.city} (Zone ${formData.zone})`,
        coords: cityCoords[formData.city],
        time: new Date().toLocaleTimeString(),
        weather: formData.weather,
        predictedLevel: getTrafficLevelLabel(response.data.predicted_traffic_level),
        timeImpact: calculateTimeImpact(response.data.predicted_traffic_level),
      };

      setPredictions((prev) => [...prev, newPrediction]);
    } catch (err) {
      console.error("Prediction error:", err);
      // setError("Failed to get prediction. Please try again."); // Don't show error for demo fallback
      
      // Fallback for demo if backend is not running
      const mockPrediction = {
        id: Date.now(),
        location: `${formData.city} (Zone ${formData.zone})`,
        coords: cityCoords[formData.city],
        time: new Date().toLocaleTimeString(),
        weather: formData.weather,
        predictedLevel: "Moderate",
        timeImpact: 5,
        isDemo: true, // Flag to indicate demo data
      };
      setPredictions((prev) => [...prev, mockPrediction]);
    } finally {
      setLoading(false);
    }
  };

  const getTrafficLevelLabel = (level) => {
    if (level < 1.5) return "Very Low";
    if (level < 2.5) return "Low";
    if (level < 3.5) return "Moderate";
    if (level < 4.5) return "High";
    return "Very High";
  };

  const calculateTimeImpact = (level) => {
    // Arbitrary calculation for demo
    return Math.round((level - 1) * 5);
  };

  return (
    <div className="traffic-prediction">
      <h2>Traffic Prediction</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>City:</label>
          <select name="city" value={formData.city} onChange={handleChange}>
            <option value="Bengaluru">Bengaluru</option>
            <option value="Chennai">Chennai</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Kolkata">Kolkata</option>
          </select>
        </div>

        <div className="form-group">
          <label>Zone (1-4):</label>
          <input
            type="number"
            name="zone"
            min="1"
            max="4"
            value={formData.zone}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Temperature (°C):</label>
          <input
            type="number"
            name="temperature"
            value={formData.temperature}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Weather:</label>
          <select name="weather" value={formData.weather} onChange={handleChange}>
            <option value="sunny">Sunny</option>
            <option value="cloudy">Cloudy</option>
            <option value="rainy">Rainy</option>
            <option value="snowy">Snowy</option>
          </select>
        </div>

        <div className="button-group">
          <button type="submit" disabled={loading}>
            {loading ? "Predicting..." : "Predict Traffic"}
          </button>
          <button
            type="button"
            className="clear-button"
            onClick={() => setPredictions([])}
            disabled={predictions.length === 0}
          >
            Clear
          </button>
        </div>
      </form>
      
      {error && <div className="error-message">{error}</div>}

      {predictions.length > 0 && (
        <div className="predictions-list">
          <h3>Recent Predictions</h3>
          {predictions.slice().reverse().map((pred) => (
            <div key={pred.id} className="prediction-item">
              <div className="prediction-header">
                <strong>{pred.location}</strong>
                <span className={`traffic-badge ${pred.predictedLevel.toLowerCase().replace(" ", "-")}`}>
                  {pred.predictedLevel}
                </span>
              </div>
              <div className="prediction-details">
                <span>{pred.time}</span>
                <span>{pred.weather}</span>
                {pred.isDemo && <span className="demo-badge">Demo</span>}
              </div>
              <div className="prediction-impact">
                Impact: +{pred.timeImpact} min
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TrafficPrediction;
