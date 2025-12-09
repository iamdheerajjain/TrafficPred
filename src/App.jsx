import React, { useState, useEffect } from "react";
import MapView from "./components/MapView";
import RouteOptimizer from "./components/RouteOptimizer";
import TrafficPrediction from "./components/TrafficPrediction";
import ThemeToggle from "./components/ThemeToggle";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");
  const [routes, setRoutes] = useState([]);
  const [predictions, setPredictions] = useState([]);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className={`app ${theme}`}>
      <header className="app-header">
        <h1>Traffic Prediction & Route Optimizer</h1>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </header>

      <main className="app-main">
        <div className="panel-container">
          <div className="panel">
            <RouteOptimizer setRoutes={setRoutes} />
          </div>
          <div className="panel">
            <TrafficPrediction
              predictions={predictions}
              setPredictions={setPredictions}
            />
          </div>
        </div>

        <div className="map-container">
          <MapView routes={routes} predictions={predictions} theme={theme} />
        </div>
      </main>
    </div>
  );
}

export default App;
