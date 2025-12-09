import React, { useState } from "react";
import axios from "axios";
import "./TrafficPrediction.css";

const TrafficPrediction = ({ predictions, setPredictions }) => {
  const [location, setLocation] = useState("");
  const [time, setTime] = useState("");
  const [weather, setWeather] = useState("sunny");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const weatherConditions = [
    { id: "sunny", name: "Sunny" },
    { id: "cloudy", name: "Cloudy" },
    { id: "rainy", name: "Rainy" },
    { id: "snowy", name: "Snowy" },
  ];

  const predictTraffic = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // In a real application, we would call a machine learning API
      // For now, we'll simulate with sample data

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Generate simulated traffic prediction based on inputs
      const trafficLevels = [
        "Very Low",
        "Low",
        "Moderate",
        "High",
        "Very High",
      ];
      const randomLevel =
        trafficLevels[Math.floor(Math.random() * trafficLevels.length)];

      // Adjust based on weather
      let adjustedLevel = randomLevel;
      if (weather === "rainy") {
        // Increase traffic level for rainy weather
        const currentIndex = trafficLevels.indexOf(randomLevel);
        if (currentIndex < trafficLevels.length - 1) {
          adjustedLevel = trafficLevels[currentIndex + 1];
        }
      } else if (weather === "snowy") {
        // Increase traffic level for snowy weather
        const currentIndex = trafficLevels.indexOf(randomLevel);
        if (currentIndex < trafficLevels.length - 2) {
          adjustedLevel = trafficLevels[currentIndex + 2];
        } else {
          adjustedLevel = trafficLevels[trafficLevels.length - 1];
        }
      }

      // Estimate travel time impact (percentage increase)
      const timeImpact = {
        sunny: 0,
        cloudy: 5,
        rainy: 20,
        snowy: 40,
      }[weather];

      const predictionData = {
        id: Date.now(),
        location,
        time,
        weather,
        predictedLevel: adjustedLevel,
        timeImpact: `${timeImpact}%`,
        timestamp: new Date().toLocaleString(),
      };

      setPredictions((prev) => [...prev, predictionData]);
    } catch (err) {
      setError("Failed to predict traffic. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="traffic-prediction">
      <h2>Traffic Prediction</h2>
      <form onSubmit={predictTraffic}>
        <div className="form-group">
          <label htmlFor="location">Location:</label>
          <input
            type="text"
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter location"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="time">Time:</label>
          <input
            type="time"
            id="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="weather">Weather Condition:</label>
          <select
            id="weather"
            value={weather}
            onChange={(e) => setWeather(e.target.value)}
          >
            {weatherConditions.map((condition) => (
              <option key={condition.id} value={condition.id}>
                {condition.name}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Predicting..." : "Predict Traffic"}
        </button>

        {error && <div className="error">{error}</div>}
      </form>

      <div className="predictions-list">
        <h3>Recent Predictions</h3>
        {predictions.length > 0 ? (
          <div className="predictions-container">
            {predictions
              .slice(-3)
              .reverse()
              .map((prediction) => (
                <div key={prediction.id} className="prediction-item">
                  <div className="prediction-header">
                    <span className="location">{prediction.location}</span>
                    <span className="timestamp">{prediction.timestamp}</span>
                  </div>
                  <div className="prediction-details">
                    <div className="detail">
                      <span className="label">Traffic Level:</span>
                      <span className="value">{prediction.predictedLevel}</span>
                    </div>
                    <div className="detail">
                      <span className="label">Weather:</span>
                      <span className="value">{prediction.weather}</span>
                    </div>
                    <div className="detail">
                      <span className="label">Time Impact:</span>
                      <span className="value">+{prediction.timeImpact}</span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <p className="no-predictions">
            No predictions yet. Enter details above to get started.
          </p>
        )}
      </div>
    </div>
  );
};

export default TrafficPrediction;
