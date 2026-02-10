// src/components/Contact.jsx
import React from "react";
import '../Styles/Styles.css';

function Contact() {
  return (
    <div>
      {/* Contact Page */}
      <section id="contact" className="page active">
        <div
          className="contact-hero"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80')",
          }}
        >
          <div className="contact-hero-overlay"></div>
          <h1 className="page-title">
            <span style={{ color: "var(--cyan)", textShadow: "0 0 20px var(--cyan-glow)" }}>
              Contact
            </span>{" "}
            <span style={{ color: "#00ff00", textShadow: "0 0 20px rgba(0, 255, 0, 0.6)" }}>
              Us
            </span>
          </h1>
          <p className="contact-hero-subtitle">We're here to help you 24/7</p>
        </div>

        <div className="contact-container">
          {/* Contact Methods Grid */}
          <div className="contact-methods-grid">
            {[
              {
                icon: "📞",
                title: "Phone Support",
                description: "Call us anytime for immediate assistance",
                details: ["+1 (800) 123-4567", "Toll-free 24/7", "Available: 24 hours a day"],
                button: "Call Now",
              },
              {
                icon: "✉️",
                title: "Email Support",
                description: "Send us an email and we'll respond within 24 hours",
                details: ["support@luxuryair.com", "General inquiries", "Response time: Within 24 hours"],
                button: "Send Email",
              },
              {
                icon: "💬",
                title: "Live Chat",
                description: "Chat with our support team in real-time",
                details: ["Available Now", "Instant responses", "Mon-Sun: 6 AM - 12 AM EST"],
                button: "Start Chat",
              },
              {
                icon: "📍",
                title: "Visit Us",
                description: "Come visit our headquarters",
                details: ["123 Aviation Blvd", "New York, NY 10001", "Mon-Fri: 9 AM - 6 PM"],
                button: "Get Directions",
              },
            ].map((item, index) => (
              <div key={index} className="contact-method-card glass-card">
                <div className="method-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p className="method-description">{item.description}</p>
                <div className="method-details">
                  {item.details.map((detail, i) => (
                    <p key={i}>{detail}</p>
                  ))}
                </div>
                <button className="neon-button small">{item.button}</button>
              </div>
            ))}
          </div>

          {/* Main Contact Section */}
          <div className="contact-main-section">
            <div className="contact-info glass-card">
              <h2>24/7 Customer Care</h2>
              <p className="contact-intro">
                Our dedicated support team is available around the clock to assist you with any questions,
                concerns, or special requests. We're committed to providing exceptional service at every step
                of your journey.
              </p>
              {/* ... aap baaki HTML ko bhi is tarah convert kar sakte hain ... */}
            </div>

            <div className="contact-form glass-card">
              <h2>Send Us a Message</h2>
              <p className="form-intro">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
              <form>
                <div className="form-row-enhanced">
                  <div className="form-group">
                    <label>First Name</label>
                    <input type="text" placeholder="John" className="glow-input" required />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" placeholder="Doe" className="glow-input" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="john.doe@example.com" className="glow-input" required />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" placeholder="+1 (555) 000-0000" className="glow-input" required />
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <select className="glow-input" required>
                    <option value="">Select a subject</option>
                    <option>General Inquiry</option>
                    <option>Booking Assistance</option>
                    <option>Complaint</option>
                    <option>Feedback</option>
                    <option>Technical Support</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea placeholder="Tell us how we can help you..." className="glow-input" rows="6" required></textarea>
                </div>
                <div className="form-options">
                  <label className="checkbox-label">
                    <input type="checkbox" required />
                    <span>I agree to the privacy policy and terms of service</span>
                  </label>
                </div>
                <button type="submit" className="neon-button full-width">
                  <span>Send Message</span>
                  <div className="button-glow"></div>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
