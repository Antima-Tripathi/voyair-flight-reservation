import { useState } from "react";

function SearchBar() {
  const [passengers, setPassengers] = useState(1);

  return (
    <div className="search-container glass-card search-slide-in">
      <div className="search-row">
        
        <div className="search-field">
          <label>From</label>
          <input
            type="text"
            placeholder="Origin Airport"
            className="glow-input"
          />
        </div>

        <div className="swap-icon">⇄</div>

        <div className="search-field">
          <label>To</label>
          <input
            type="text"
            placeholder="Destination Airport"
            className="glow-input"
          />
        </div>

        <div className="search-field">
          <label>Departure</label>
          <input type="date" className="glow-input" />
        </div>

        <div className="search-field">
          <label>Return</label>
          <input type="date" className="glow-input" />
        </div>

        <div className="search-field">
          <label>Class</label>
          <select className="glow-input">
            <option>Economy</option>
            <option>Business</option>
            <option>First Class</option>
          </select>
        </div>

        <div className="search-field">
          <label>Passengers</label>
          <input
            type="number"
            min="1"
            max="9"
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            className="glow-input"
          />
        </div>

      </div>

      <button className="neon-button search-btn">
        <span>Search Flights</span>
        <div className="button-glow"></div>
      </button>
    </div>
  );
}

export default SearchBar;
