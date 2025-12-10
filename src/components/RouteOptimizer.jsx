import React, { useState } from "react";
import axios from "axios";
import "./RouteOptimizer.css";

const RouteOptimizer = ({ setRoutes }) => {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [vehicleType, setVehicleType] = useState("car");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentRoute, setCurrentRoute] = useState(null);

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
    setCurrentRoute(null);

    try {
      // Check for preset: Bengaluru to Chennai by car
      if (
        origin.toLowerCase().trim() === "bengaluru" &&
        destination.toLowerCase().trim() === "chennai" &&
        vehicleType === "car"
      ) {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const presetRoute = {
          id: Date.now(),
          origin: "Bengaluru",
          destination: "Chennai",
          vehicleType: "car",
          distance: "346.00", // Approx distance
          estimatedTime: "360", // Approx 6 hours
          fuelNeeded: "28.83", // Approx based on 12km/l
          fuelCost: (28.83 * 100).toFixed(2), // Approx 100 INR/L
          coords: [
            { lat: 12.9716, lng: 77.5946 }, // Bengaluru
            { lat: 12.8400, lng: 78.0000 }, // Waypoint 1
            { lat: 12.9000, lng: 79.1300 }, // Waypoint 2 (Vellore approx)
            { lat: 13.0827, lng: 80.2707 }, // Chennai
          ],
          roadType: "Highway (NH48)",
          weather: "Sunny, 32°C",
          trafficCondition: "Moderate",
        };

        setRoutes((prev) => [...prev, presetRoute]);
        setCurrentRoute(presetRoute);
        setLoading(false);
        return;
      }

      // Check for preset: Hassan to Shravanabelagola by car
      if (
        origin.toLowerCase().trim() === "hassan" &&
        destination.toLowerCase().trim() === "shravanabelagola" &&
        vehicleType === "car"
      ) {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const presetRoute = {
          id: Date.now(),
          origin: "Hassan",
          destination: "Shravanabelagola",
          vehicleType: "car",
          distance: "51.00", // Approx distance
          estimatedTime: "75", // Approx 1 hr 15 mins
          fuelNeeded: "4.25", // Approx based on 12km/l
          fuelCost: (4.25 * 100).toFixed(2), // Approx 100 INR/L
          coords: [
            { lat: 13.0033, lng: 76.1004 }, // Hassan
            { lat: 12.9600, lng: 76.2600 }, // Waypoint 1 (Channarayapatna approx)
            { lat: 12.8576, lng: 76.4875 }, // Shravanabelagola
          ],
          roadType: "State Highway (SH 47)",
          weather: "Partly Cloudy, 28°C",
          trafficCondition: "Low",
        };

        setRoutes((prev) => [...prev, presetRoute]);
        setCurrentRoute(presetRoute);
        setLoading(false);
        return;
      }

      // Check for preset: Mangaluru to Shivamogga by car
      if (
        origin.toLowerCase().trim() === "mangaluru" &&
        destination.toLowerCase().trim() === "shivamogga" &&
        vehicleType === "car"
      ) {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const presetRoute = {
          id: Date.now(),
          origin: "Mangaluru",
          destination: "Shivamogga",
          vehicleType: "car",
          distance: "195.00", // Approx distance
          estimatedTime: "270", // Approx 4 hr 30 mins
          fuelNeeded: "16.25", // Approx based on 12km/l
          fuelCost: (16.25 * 100).toFixed(2), // Approx 100 INR/L
          coords: [
            { lat: 12.9141, lng: 74.8560 }, // Mangaluru
            { lat: 13.2175, lng: 74.9975 }, // Karkala
            { lat: 13.5000, lng: 75.1000 }, // Agumbe area
            { lat: 13.9299, lng: 75.5681 }, // Shivamogga
          ],
          roadType: "National Highway (NH 169)",
          weather: "Cloudy, 26°C",
          trafficCondition: "Moderate",
        };

        setRoutes((prev) => [...prev, presetRoute]);
        setCurrentRoute(presetRoute);
        setLoading(false);
        return;
      }

      // Check for preset: Channarayapatna to Kunigal by car
      if (
        origin.toLowerCase().trim() === "channarayapatna" &&
        destination.toLowerCase().trim() === "kunigal" &&
        vehicleType === "car"
      ) {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const presetRoute = {
          id: Date.now(),
          origin: "Channarayapatna",
          destination: "Kunigal",
          vehicleType: "car",
          distance: "75.00", // Approx distance
          estimatedTime: "90", // Approx 1 hr 30 mins
          fuelNeeded: "6.25", // Approx based on 12km/l
          fuelCost: (6.25 * 100).toFixed(2), // Approx 100 INR/L
          coords: [
            { lat: 12.9015, lng: 76.3883 }, // Channarayapatna
            { lat: 12.9500, lng: 76.6000 }, // Bellur Cross approx
            { lat: 13.0250, lng: 77.0300 }, // Kunigal
          ],
          roadType: "National Highway (NH 75)",
          weather: "Sunny, 30°C",
          trafficCondition: "Moderate",
        };

        setRoutes((prev) => [...prev, presetRoute]);
        setCurrentRoute(presetRoute);
        setLoading(false);
        return;
      }

      // Check for preset: Kolkata to Delhi by car
      if (
        origin.toLowerCase().trim() === "kolkata" &&
        destination.toLowerCase().trim() === "delhi" &&
        vehicleType === "car"
      ) {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const presetRoute = {
          id: Date.now(),
          origin: "Kolkata",
          destination: "Delhi",
          vehicleType: "car",
          distance: "1490.00", // Approx distance
          estimatedTime: "1560", // Approx 26 hours
          fuelNeeded: "124.17", // Approx based on 12km/l
          fuelCost: (124.17 * 100).toFixed(2), // Approx 100 INR/L
          coords: [
            { lat: 22.5726, lng: 88.3639 }, // Kolkata
            { lat: 23.6900, lng: 85.2700 }, // Hazaribagh approx
            { lat: 25.3176, lng: 82.9739 }, // Varanasi
            { lat: 27.1767, lng: 78.0081 }, // Agra
            { lat: 28.7041, lng: 77.1025 }, // Delhi
          ],
          roadType: "National Highway (NH 19)",
          weather: "Hazy, 25°C",
          trafficCondition: "High",
        };

        setRoutes((prev) => [...prev, presetRoute]);
        setCurrentRoute(presetRoute);
        setLoading(false);
        return;
      }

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
      const fuelCost = fuelNeeded * 100; // Assume 100 INR/L

      const routeData = {
        id: Date.now(),
        origin,
        destination,
        vehicleType,
        distance: distance.toFixed(2),
        estimatedTime: estimatedTime.toFixed(0),
        fuelNeeded: fuelNeeded.toFixed(2),
        fuelCost: fuelCost.toFixed(2),
        coords: [originCoords, destinationCoords],
        roadType: "Standard Road",
        weather: "Clear",
      };

      setRoutes((prev) => [...prev, routeData]);
      setCurrentRoute(routeData);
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

      {currentRoute && (
        <div className="route-results">
          <h3>Route Details</h3>
          <div className="result-grid">
            <div className="result-item">
              <span className="label">Distance:</span>
              <span className="value">{currentRoute.distance} km</span>
            </div>
            <div className="result-item">
              <span className="label">Est. Time:</span>
              <span className="value">{currentRoute.estimatedTime} min</span>
            </div>
            <div className="result-item">
              <span className="label">Fuel Needed:</span>
              <span className="value">{currentRoute.fuelNeeded} L</span>
            </div>
            <div className="result-item">
              <span className="label">Fuel Cost:</span>
              <span className="value">₹{currentRoute.fuelCost}</span>
            </div>
            <div className="result-item">
              <span className="label">Weather:</span>
              <span className="value">{currentRoute.weather}</span>
            </div>
            <div className="result-item">
              <span className="label">Road Type:</span>
              <span className="value">{currentRoute.roadType}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RouteOptimizer;
