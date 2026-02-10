import React from "react";

function DashboardHero() {
  // Get user data from localStorage
  const userdata = JSON.parse(localStorage.getItem("userdata")) || {};

  return (
    <div className="dashboard-hero-simple">
      <div className="dashboard-hero-overlay-simple"></div>
      <div className="dashboard-hero-content-simple">
        <div className="dashboard-welcome">
          <div className="welcome-profile">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
              alt="Profile" 
              className="welcome-profile-img" 
            />
            <div className="profile-status-simple"></div>
          </div>
          <div className="welcome-text">
            <h1>Welcome Back, <span className="cyan-text">{userdata.first_name} {userdata.last_name}</span></h1>
            <p>Premium Member Since 2020</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardHero;
