// src/components/About.jsx
import React from "react";
import "../Styles/Styles.css";

function About() {
  return (
    <section className="page active">
      {/* Hero Section */}
      <div
        className="about-hero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80')",
        }}
      >
        <div className="about-hero-overlay"></div>
        <h1 className="page-title">About Luxury Air</h1>
        <p className="about-hero-subtitle">
          Redefining Air Travel Excellence Since 2010
        </p>
      </div>

      <div className="about-container">
        {/* Our Story */}
        <div className="about-section glass-card">
          <h2 className="section-title">Our Story</h2>
          <div className="about-content-grid">
            <div className="about-text">
              <p className="lead-text">
                Luxury Air was founded with a vision to transform air travel into an extraordinary experience. We believe that every journey should be memorable, comfortable, and seamless.
              </p>
              <p>
                Since our inception in 2010, we have been at the forefront of innovation in the aviation industry. With over 500 destinations across 100+ countries, we have served millions of passengers, each receiving our signature luxury service.
              </p>
              <p>
                Our commitment to excellence has earned us numerous awards, including "Best Premium Airline" for five consecutive years and "Most Innovative Service" in 2023. We continue to push boundaries, introducing cutting-edge technology and unparalleled comfort.
              </p>
            </div>

            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-number">15M+</div>
                <div className="stat-label">Happy Passengers</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Destinations</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">100+</div>
                <div className="stat-label">Countries</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Customer Support</div>
              </div>
            </div>
          </div>
        </div>

        {/* You can continue similarly for Mission, Vision, Values, etc. */}
      </div>
    </section>
  );
}

export default About;
