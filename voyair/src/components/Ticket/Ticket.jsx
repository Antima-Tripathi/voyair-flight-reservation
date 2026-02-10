import React from "react";
//import "./Ticket.css"; // apna CSS yaha import karein

const Ticket = () => {
  return (
    <section id="ticket" className="page active">
      <div className="ticket-container">
        <div className="boarding-pass glass-card">
          <div className="ticket-header">
            <div className="airline-logo">✈️ VoyAir</div>
            <div className="ticket-type">BOARDING PASS</div>
          </div>

          <div className="ticket-body">
            <div className="ticket-section">
              <div className="ticket-field">
                <label>Passenger</label>
                <span>JOHN DOE</span>
              </div>
              <div className="ticket-field">
                <label>Flight Number</label>
                <span>AA1234</span>
              </div>
              <div className="ticket-field">
                <label>Date</label>
                <span>Dec 25, 2024</span>
              </div>
            </div>

            <div className="ticket-section">
              <div className="ticket-field">
                <label>From</label>
                <span>JFK - New York</span>
              </div>
              <div className="ticket-field">
                <label>To</label>
                <span>LHR - London</span>
              </div>
              <div className="ticket-field">
                <label>Seat</label>
                <span>3A</span>
              </div>
            </div>

            <div className="ticket-section">
              <div className="ticket-field">
                <label>Departure</label>
                <span>08:00</span>
              </div>
              <div className="ticket-field">
                <label>Arrival</label>
                <span>14:30</span>
              </div>
              <div className="ticket-field">
                <label>Class</label>
                <span>Business</span>
              </div>
            </div>
          </div>

          <div className="ticket-qr">
            <div className="qr-code">
              <div className="qr-pattern"></div>
            </div>
            <div className="qr-text">Scan for Boarding</div>
          </div>

          <div className="ticket-footer">
            <button className="neon-button" id="download-ticket">
              Download
            </button>
            <button className="neon-button" id="print-ticket">
              Print
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ticket;
