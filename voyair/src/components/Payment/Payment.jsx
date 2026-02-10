import React, { useState } from "react";
//import "./Payment.css";

const Payment = () => {
  // State for card info
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  // State for order summary
  const [seats, setSeats] = useState("");
  const [totalPassengers, setTotalPassengers] = useState(1);

  return (
    <section id="payment" className="page active">
      <div className="payment-container">
        <h1 className="page-title">Payment</h1>

        <div className="payment-grid">
          {/* Payment Methods */}
          <div className="payment-methods glass-card">
            <h2>Payment Method</h2>
            <div className="payment-options">
              <div className="payment-option active">
                <div className="payment-icon">💳</div>
                <span>Credit/Debit Card</span>
              </div>
              <div className="payment-option">
                <div className="payment-icon">📱</div>
                <span>UPI</span>
              </div>
              <div className="payment-option">
                <div className="payment-icon">₿</div>
                <span>Bitcoin</span>
              </div>
              <div className="payment-option">
                <div className="payment-icon">🏦</div>
                <span>Net Banking</span>
              </div>
            </div>

            <div className="card-form">
              <div className="card-preview glass-card">
                <div className="card-chip"></div>
                <div className="card-number">
                  {cardNumber ? cardNumber : "**** **** **** 1234"}
                </div>
                <div className="card-details">
                  <div className="card-name">{cardName ? cardName : "JOHN DOE"}</div>
                  <div className="card-expiry">{expiry ? expiry : "12/25"}</div>
                </div>
              </div>

              <form className="card-input-form">
                <div className="form-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="glow-input"
                    maxLength="19"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="glow-input"
                      maxLength="5"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="glow-input"
                      maxLength="3"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Cardholder Name</label>
                  <input
                    type="text"
                    placeholder="JOHN DOE"
                    className="glow-input"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Seats</label>
                  <input
                    type="text"
                    placeholder="Ex: 1A, 1B"
                    className="glow-input"
                    value={seats}
                    onChange={(e) => setSeats(e.target.value)}
                  />
                </div>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="order-summary glass-card">
            <h2>Order Summary</h2>
            <div className="summary-item">
              <span>Flight</span>
              <span>New York → London</span>
            </div>
            <div className="summary-item">
              <span>Class</span>
              <span>Business</span>
            </div>
            <div className="summary-item">
              <span>Seats</span>
              <span id="summary-seats">{seats ? seats : "-"}</span>
            </div>
            <div className="summary-item">
              <span>Passengers</span>
              <span>{totalPassengers}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-total">
              <span>Total</span>
              <span className="gold-text">${1299 * totalPassengers}</span>
            </div>
            <button
              className="neon-button full-width"
              onClick={() => alert("Payment processed!")}
            >
              <span>Pay Now</span>
              <div className="button-glow"></div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Payment;
