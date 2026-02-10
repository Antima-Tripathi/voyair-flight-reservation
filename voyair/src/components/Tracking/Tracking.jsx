import React from "react";
//import "./Tracking.css"; // apna CSS yaha import karein

const Tracking = () => {
  return (
    <section id="tracking" className="page active">
      <div className="tracking-container">
        <h1 className="page-title">Live Flight Tracking</h1>
        <div className="world-map glass-card">
          <div className="map-grid">
            <div className="map-point" style={{ top: "30%", left: "20%" }}>
              <div className="point-pulse"></div>
              <div className="point-label">JFK</div>
            </div>
            <div className="map-point" style={{ top: "25%", left: "50%" }}>
              <div className="point-pulse"></div>
              <div className="point-label">LHR</div>
            </div>
            <div className="flight-path"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tracking;
