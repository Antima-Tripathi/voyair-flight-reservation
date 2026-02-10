import React from "react";

function DashboardStats() {
  const stats = [
    { icon: "📊", title: "Booked Flights", number: 5, trend: "↑ 2 this month", bg: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" },
    { icon: "💰", title: "Wallet Balance", number: "$2,450", trend: "+$500 this month", bg: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80" },
    { icon: "🎫", title: "Active Tickets", number: 3, trend: "Next: Dec 25, 2024", bg: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" },
    { icon: "⭐", title: "Loyalty Points", number: "12,500", trend: "5,000 to next tier", bg: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80" },
  ];

  return (
    <div className="dashboard-stats-grid">
      {stats.map((stat, index) => (
        <div 
          key={index} 
          className="dashboard-card glass-card dashboard-card-image"
          style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url('${stat.bg}')` }}
        >
          <div className="card-icon-large">{stat.icon}</div>
          <div className="card-content">
            <h3>{stat.title}</h3>
            <p className={`card-number ${stat.title === "Wallet Balance" || stat.title === "Loyalty Points" ? "cyan-text" : ""}`}>{stat.number}</p>
            <p className="card-trend">{stat.trend}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashboardStats;
