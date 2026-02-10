// src/components/Reviews/Reviews.jsx
import React from "react";
//import './Reviews.css'; // Agar alag CSS file hai, usko import karein

const Reviews = () => {
  return (
    <section id="reviews" className="page active">
      <div className="reviews-container">
        <h1 className="page-title">Customer Reviews</h1>
        <div className="reviews-slider">
          <div className="review-card glass-card">
            <div className="review-avatar">👤</div>
            <div className="review-stars">⭐⭐⭐⭐⭐</div>
            <p className="review-text">
              "Amazing experience! The luxury service exceeded all expectations."
            </p>
            <p className="review-author">- Sarah Johnson</p>
          </div>

          <div className="review-card glass-card">
            <div className="review-avatar">👤</div>
            <div className="review-stars">⭐⭐⭐⭐⭐</div>
            <p className="review-text">
              "Best flight booking system I've ever used. Highly recommended!"
            </p>
            <p className="review-author">- Michael Chen</p>
          </div>

          <div className="review-card glass-card">
            <div className="review-avatar">👤</div>
            <div className="review-stars">⭐⭐⭐⭐⭐</div>
            <p className="review-text">
              "Premium service at its finest. Worth every penny!"
            </p>
            <p className="review-author">- Emily Davis</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
