import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-grid">

          {/* Brand */}
          <div className="footer-box">
            <h3>✈️ VoyAir</h3>
            <p>Luxury Flight Reservation System</p>
            <p className="footer-desc">
              Book flights with confidence. Secure, fast and trusted airline booking platform.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-box">
            <h4>Quick Links</h4>
            <a href="/">Home</a>
            <a href="/book-flight">Book Flight</a>
            <a href="/dashboard">Dashboard</a>
            <a href="/my-bookings">My Bookings</a>
            <a href="/contact">Contact</a>
          </div>

          {/* Services */}
          <div className="footer-box">
            <h4>Services</h4>
            <p>Domestic Flights</p>
            <p>International Flights</p>
            <p>Group Booking</p>
            <p>Student Fare</p>
          </div>

          {/* Contact */}
          <div className="footer-box">
            <h4>Contact</h4>
            <p>📍 Delhi, India</p>
            <p>📧 support@voyair.com</p>
            <p>📞 +91 6265381174</p>
          </div>

        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} VoyAir. All Rights Reserved.</p>
          <div className="socials">
            <span>🌐</span>
            <span>📘</span>
            <span>📷</span>
            <span>🐦</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
