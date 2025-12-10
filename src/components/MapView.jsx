import React, { useEffect, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Polyline,
  Marker,
  Popup,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "./MapView.css";

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const MapView = ({ routes, predictions, theme }) => {
  const mapRef = useRef();

  // Default center (Bengaluru)
  const defaultCenter = [12.9716, 77.5946];
  const defaultZoom = 10;

  // Traffic color mapping
  const trafficColors = {
    "Very Low": "#00ff00",
    Low: "#90ee90",
    Moderate: "#ffff00",
    High: "#ffa500",
    "Very High": "#ff0000",
  };

  useEffect(() => {
    if (mapRef.current) {
      // Update map tile layer based on theme
      const map = mapRef.current;
      const tiles = map.eachLayer((layer) => {
        if (layer instanceof L.TileLayer) {
          layer.remove();
        }
      });

      const tileLayer =
        theme === "dark"
          ? L.tileLayer(
              "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
              {
                attribution:
                  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
                maxZoom: 19,
              }
            )
          : L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
              attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
              maxZoom: 19,
            });

      tileLayer.addTo(map);
    }
  }, [theme]);

  // Auto-fit bounds when routes change
  useEffect(() => {
    if (mapRef.current && routes.length > 0) {
      const map = mapRef.current;
      const allCoords = routes.flatMap((route) => route.coords);
      if (allCoords.length > 0) {
        const bounds = L.latLngBounds(allCoords.map((c) => [c.lat, c.lng]));
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [routes]);

  return (
    <div className="map-view">
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        ref={mapRef}
        className="map-container"
      >
        <TileLayer
          url={
            theme === "dark"
              ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          }
          attribution={
            theme === "dark"
              ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
              : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          }
        />

        {/* Render routes */}
        {routes.map((route) => (
          <Polyline
            key={route.id}
            positions={route.coords}
            color="#2563eb"
            weight={5}
            opacity={0.7}
          >
            <Popup>
              <div className="route-popup">
                <h3>Route Details</h3>
                <p>
                  <strong>From:</strong> {route.origin}
                </p>
                <p>
                  <strong>To:</strong> {route.destination}
                </p>
                <p>
                  <strong>Distance:</strong> {route.distance} km
                </p>
                <p>
                  <strong>Estimated Time:</strong> {route.estimatedTime} min
                </p>
                <p>
                  <strong>Fuel Needed:</strong> {route.fuelNeeded} liters
                </p>
                {route.roadType && (
                  <p>
                    <strong>Road Type:</strong> {route.roadType}
                  </p>
                )}
                {route.weather && (
                  <p>
                    <strong>Weather:</strong> {route.weather}
                  </p>
                )}
              </div>
            </Popup>
          </Polyline>
        ))}

        {/* Render markers for route points */}
        {routes.flatMap((route) =>
          route.coords.map((coord, index) => (
            <Marker
              key={`${route.id}-${index}`}
              position={[coord.lat, coord.lng]}
            >
              <Popup>
                <div className="marker-popup">
                  <h3>{index === 0 ? "Start" : "End"}</h3>
                  <p>{index === 0 ? route.origin : route.destination}</p>
                </div>
              </Popup>
            </Marker>
          ))
        )}

        {/* Render traffic prediction markers */}
        {predictions.map((prediction) => {
          // Use prediction coords if available, otherwise random offset around default center
          const position = prediction.coords
            ? prediction.coords
            : [
                defaultCenter[0] + (Math.random() - 0.5) * 0.1,
                defaultCenter[1] + (Math.random() - 0.5) * 0.1,
              ];

          return (
            <Marker
              key={prediction.id}
              position={position}
              icon={L.divIcon({
                className: "traffic-marker",
                html: `<div class="traffic-marker-content" style="background-color: ${
                  trafficColors[prediction.predictedLevel] || "#808080"
                }"></div>`,
                iconSize: [20, 20],
                iconAnchor: [10, 10],
              })}
            >
              <Popup>
                <div className="prediction-popup">
                  <h3>Traffic Prediction</h3>
                  <p>
                    <strong>Location:</strong> {prediction.location}
                  </p>
                  <p>
                    <strong>Time:</strong> {prediction.time}
                  </p>
                  <p>
                    <strong>Weather:</strong> {prediction.weather}
                  </p>
                  <p>
                    <strong>Predicted Level:</strong>{" "}
                    {prediction.predictedLevel}
                  </p>
                  <p>
                    <strong>Time Impact:</strong> +{prediction.timeImpact}
                  </p>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default MapView;
