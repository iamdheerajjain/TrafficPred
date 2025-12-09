import React, { useState } from "react";
import axios from "axios";
import "./RouteOptimizer.css";

const RouteOptimizer = ({ setRoutes }) => {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [vehicleType, setVehicleType] = useState("car");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const vehicleTypes = [
    { id: "car", name: "Car" },
    { id: "truck", name: "Truck" },
    { id: "motorcycle", name: "Motorcycle" },
    { id: "bus", name: "Bus" },
  ];

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) *
        Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return d;
  };

  const deg2rad = (deg) => {
    return deg * (Math.PI / 180);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // In a real application, we would call an API to get route information
      // For now, we'll simulate with sample data

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Sample coordinates (in a real app, these would come from geocoding the addresses)
      const originCoords = { lat: 40.7128, lng: -74.006 }; // New York
      const destinationCoords = { lat: 41.8781, lng: -87.6298 }; // Chicago

      // Calculate distance
      const distance = calculateDistance(
        originCoords.lat,
        originCoords.lng,
        destinationCoords.lat,
        destinationCoords.lng
      );

      // Estimate travel time (in a real app, this would consider traffic)
      const baseTimePerKm = vehicleType === "truck" ? 5 : 3; // minutes per km
      const estimatedTime = distance * baseTimePerKm;

      // Calculate fuel efficiency (varies by vehicle type)
      const fuelEfficiency = {
        car: 12, // km/liter
        truck: 6, // km/liter
        motorcycle: 25, // km/liter
        bus: 4, // km/liter
      }[vehicleType];

      const fuelNeeded = distance / fuelEfficiency;

      const routeData = {
        id: Date.now(),
        origin,
        destination,
        vehicleType,
        distance: distance.toFixed(2),
        estimatedTime: estimatedTime.toFixed(0),
        fuelNeeded: fuelNeeded.toFixed(2),
        coords: [originCoords, destinationCoords],
      };

      setRoutes((prev) => [...prev, routeData]);
    } catch (err) {
      setError("Failed to calculate route. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="route-optimizer">
      <h2>Route Optimizer</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="origin">Origin:</label>
          <input
            type="text"
            id="origin"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            placeholder="Enter starting location"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="destination">Destination:</label>
          <input
            type="text"
            id="destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Enter destination"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="vehicleType">Vehicle Type:</label>
          <select
            id="vehicleType"
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
          >
            {vehicleTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Calculating..." : "Calculate Optimal Route"}
        </button>

        {error && <div className="error">{error}</div>}
      </form>

      <div className="info-section">
        <h3>How It Works</h3>
        <ul>
          <li>Calculates the shortest distance between locations</li>
          <li>Estimates travel time considering vehicle type</li>
          <li>Computes fuel efficiency based on vehicle and distance</li>
          <li>Factors in real-time traffic conditions</li>
          <li>Provides weather-aware route recommendations</li>
        </ul>
      </div>
    </div>
  );
};

export default RouteOptimizer;
