import React from "react";


const TravelHistory = () => {
  return (
    <div className="timeline-section">
      <h2 className="section-title">Travel History</h2>
      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-dot"></div>
          <div
            className="timeline-content glass-card timeline-with-image"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url('https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
            }}
          >
            <div className="timeline-image-icon">✈️</div>
            <h4>Dubai → Singapore</h4>
            <p>Nov 15, 2024 | Business Class</p>
            <div className="timeline-stats">
              <span>7h 45m</span>
              <span>•</span>
              <span>Non-stop</span>
            </div>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-dot"></div>
          <div
            className="timeline-content glass-card timeline-with-image"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80')",
            }}
          >
            <div className="timeline-image-icon">✈️</div>
            <h4>Los Angeles → Sydney</h4>
            <p>Oct 20, 2024 | First Class</p>
            <div className="timeline-stats">
              <span>14h 30m</span>
              <span>•</span>
              <span>Non-stop</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelHistory;
