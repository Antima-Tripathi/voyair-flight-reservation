// src/components/SeatSelection/SeatSelection.jsx
import React, { useState } from "react";
//import './SeatSelection.css'; // Apna CSS file import karein

const SeatSelection = () => {
  const [selectedSeats, setSelectedSeats] = useState([]);

  const handleSeatClick = (seat) => {
    if (seat.classList.contains("reserved")) return;

    const seatNumber = seat.dataset.seat;
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatNumber));
    } else {
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  return (
    <section id="seats" className="page active">
      <div className="seats-container">
        <h1 className="page-title">Select Your Seat</h1>

        <div className="aircraft-layout">
          <div className="aircraft-cabin glass-card">

            {/* First Class */}
            <div className="cabin-section">
              <div className="cabin-label">First Class</div>
              <div className="seats-grid premium">
                {["1A", "1B", "1C", "1D", "2A", "2B", "2C", "2D"].map((seat) => (
                  <div
                    key={seat}
                    className={`seat ${["2A","2B"].includes(seat) ? "reserved" : "available"} ${selectedSeats.includes(seat) ? "selected" : ""}`}
                    data-seat={seat}
                    onClick={(e) => handleSeatClick(e.currentTarget)}
                  >
                    {seat}
                  </div>
                ))}
              </div>
            </div>

            <div className="cabin-divider"></div>

            {/* Business Class */}
            <div className="cabin-section">
              <div className="cabin-label">Business Class</div>
              <div className="seats-grid business">
                {["3A","3B","3C","3D","4A","4B","4C","4D"].map((seat) => (
                  <div
                    key={seat}
                    className={`seat ${["4C"].includes(seat) ? "reserved" : "available"} ${selectedSeats.includes(seat) ? "selected" : ""}`}
                    data-seat={seat}
                    onClick={(e) => handleSeatClick(e.currentTarget)}
                  >
                    {seat}
                  </div>
                ))}
              </div>
            </div>

            <div className="cabin-divider"></div>

            {/* Economy Class */}
            <div className="cabin-section">
              <div className="cabin-label">Economy Class</div>
              <div className="seats-grid economy">
                {["5A","5B","5C","5D","5E","5F","6A","6B","6C","6D","6E","6F"].map((seat) => (
                  <div
                    key={seat}
                    className={`seat ${["6A","6B"].includes(seat) ? "reserved" : "available"} ${selectedSeats.includes(seat) ? "selected" : ""}`}
                    data-seat={seat}
                    onClick={(e) => handleSeatClick(e.currentTarget)}
                  >
                    {seat}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Legend */}
        <div className="seat-legend glass-card">
          <div className="legend-item">
            <div className="legend-seat available"></div>
            <span>Available</span>
          </div>
          <div className="legend-item">
            <div className="legend-seat reserved"></div>
            <span>Reserved</span>
          </div>
          <div className="legend-item">
            <div className="legend-seat selected"></div>
            <span>Selected</span>
          </div>
          <div className="legend-item">
            <div className="legend-seat vip"></div>
            <span>VIP</span>
          </div>
        </div>

        {/* Selected Seats */}
        <div className="selected-seats glass-card">
          <h3>Selected Seats: <span id="selected-seats-list">{selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}</span></h3>
          <button className="neon-button" id="proceed-payment">
            Proceed to Payment
          </button>
        </div>

      </div>
    </section>
  );
};

export default SeatSelection;
