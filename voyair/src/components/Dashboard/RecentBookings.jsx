import React from "react";

function RecentBookings() {
  const bookings = [
    { route: "New York → London", flight: "#AA1234", date: "Dec 25, 2024", time: "08:00 - 14:30", status: "Confirmed", className: "Business Class", price: "$1,299", bg: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" },
    { route: "Paris → Tokyo", flight: "#JL5678", date: "Jan 10, 2025", time: "10:30 - 21:45", status: "Confirmed", className: "First Class", price: "$2,999", bg: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=2073&q=80" },
  ];

  return (
    <div className="bookings-section">
      <h2 className="section-title">Recent Bookings</h2>
      <div className="bookings-list">
        {bookings.map((b, i) => (
          <div key={i} className="booking-item glass-card booking-item-image" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url('${b.bg}')` }}>
            <div className="booking-item-content">
              <div className="booking-route-visual">
                {b.route.split(" → ").map((city, idx) => (
                  <div key={idx} className="route-city-small">
                    <div className="city-code-small">{city.split(" ")[0]}</div>
                    <div className="city-name-small">{city}</div>
                  </div>
                ))}
                <div className="route-arrow-small">→</div>
              </div>
              <div className="booking-info">
                <h3>{b.route}</h3>
                <p>Flight {b.flight} | Date: {b.date} | {b.time}</p>
                <div className="booking-meta">
                  <span className={`status-badge ${b.status.toLowerCase()}`}>{b.status}</span>
                  <span className="booking-class">{b.className}</span>
                  <span className="booking-price">{b.price}</span>
                </div>
              </div>
              <button className="neon-button small" onClick={() => alert("Go to ticket page")}>View Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentBookings;
