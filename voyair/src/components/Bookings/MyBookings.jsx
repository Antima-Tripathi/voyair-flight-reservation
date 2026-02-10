import React from "react";
import { useNavigate } from "react-router-dom";

const MyBookings = () => {
  const navigate = useNavigate();

  return (
    <section id="my-bookings" className="page active">

      <div
        className="bookings-hero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05')",
        }}
      >
        <div className="bookings-hero-overlay"></div>
        <h1 className="page-title">My Bookings</h1>
        <p className="bookings-subtitle">
          Manage all your flight reservations in one place
        </p>
      </div>

      <div className="bookings-container">

        <div className="booking-stats-grid">
          <div className="stat-card glass-card">
            <h3>Upcoming Flights</h3>
            <p>5</p>
          </div>
          <div className="stat-card glass-card">
            <h3>Completed</h3>
            <p>12</p>
          </div>
          <div className="stat-card glass-card">
            <h3>Total Spent</h3>
            <p>$15,450</p>
          </div>
          <div className="stat-card glass-card">
            <h3>Miles Earned</h3>
            <p>45,230</p>
          </div>
        </div>

        <div className="booking-filters glass-card">
          <input className="glow-input" placeholder="Search bookings..." />
          <button className="neon-button small">Search</button>
        </div>

        <div className="bookings-section">
          <h2>Upcoming Flights</h2>

          <div className="booking-card-detailed glass-card">
            <h3>New York → London</h3>
            <p>Flight: AA1234</p>
            <p>Date: Dec 25, 2024</p>

            <div className="booking-card-footer">

              <button
                className="action-btn-view"
                onClick={() => navigate("/ticket")}
              >
                View Ticket
              </button>

              <button
                className="action-btn-modify"
                onClick={() => navigate("/book-flight")}
              >
                Modify
              </button>

              <button className="action-btn-cancel">Cancel</button>

              <button
                className="action-btn-checkin"
                onClick={() => navigate("/tracking")}
              >
                Check-in
              </button>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default MyBookings;
