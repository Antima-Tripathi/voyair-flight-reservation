import React from "react";
// Agar aapne dashboard ke liye alag CSS banaya hai

const DashboardSidebar = () => {
  return (
    <div className="dashboard-sidebar">
      <div className="quick-stats glass-card">
        <h3>Quick Stats</h3>
        <div className="quick-stat-item">
          <span className="stat-label-small">Total Miles</span>
          <span className="stat-value-small">125,430</span>
        </div>
        <div className="quick-stat-item">
          <span className="stat-label-small">Favorite Destination</span>
          <span className="stat-value-small">London</span>
        </div>
        <div className="quick-stat-item">
          <span className="stat-label-small">This Year Flights</span>
          <span className="stat-value-small">18</span>
        </div>
      </div>

      <div className="upcoming-reminder glass-card">
        <h3>Upcoming Trip</h3>
        <div className="reminder-content">
          <div className="reminder-route">JFK → LHR</div>
          <div className="reminder-date">Dec 25, 2024</div>
          <div className="reminder-countdown">3 days remaining</div>
          <button
            className="neon-button small full-width"
            onClick={() => window.location.href = "/my-bookings"}
          >
            View Booking
          </button>
        </div>
      </div>

      <div className="loyalty-progress glass-card">
        <h3>Loyalty Progress</h3>
        <div className="progress-bar-container">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: "75%" }}></div>
          </div>
          <div className="progress-text">75% to Platinum</div>
        </div>
        <p className="progress-note">5,000 more points needed</p>
      </div>
    </div>
  );
};

export default DashboardSidebar;
