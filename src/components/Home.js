// add new one 

import React, { useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  // Why Choose Us options including "Other"
  const commentOptions = [
    "✅ Fresh & Healthy Products",
    "🚚 Fast & Reliable Delivery",
    "🧼 High Hygiene Standards",
    "🌱 Sustainable Farming",
    "Other",
  ];

  const [selectedIndex, setSelectedIndex] = useState(null);
  const [otherComment, setOtherComment] = useState("");

  // Handle click on feature
  const handleClick = (index) => {
    setSelectedIndex(index);
  };

  // Submit Other comment
  const handleOtherSubmit = () => {
    if (otherComment.trim() !== "") {
      alert(`You submitted: ${otherComment}`);
      setOtherComment("");
      setSelectedIndex(null);
    }
  };

  return (
    <section className="home">

      {/* ================= HERO SECTION ================= */}
      <div className="hero">
        <div className="hero-content">
          <h1>🐔 Chicken Online Shop</h1>
          <h1>Fresh & Healthy Poultry Products 🐔</h1>
          <p>
            Order live chickens, fresh meat, and poultry feeds directly from our trusted farm.
          </p>
          <Link to="/products" className="btn hero-btn">
            Order Fresh Chickens Now
          </Link>
        </div>
      </div>

      {/* ================= AUTO SCROLL GALLERY ================= */}
      <div className="gallery-preview">
        <h2>Our Farm & Products</h2>
        <Link to="/gallery">
          <div className="gallery-track">
            <img src="/image/2.jpg" alt="Chicken" />
            <img src="/image/3.jpg" alt="Chicken" />
            <img src="/image/4.jpg" alt="Chicken" />
            <img src="/image/5.jpg" alt="Chicken" />
            <img src="/image/6.jpg" alt="Chicken" />
            <img src="/image/8.jpg" alt="Chicken" />
            <img src="/image/9.jpg" alt="Chicken" />
            <img src="/image/10.jpg" alt="Chicken" />
            <img src="/image/11.jpg" alt="Chicken" />
          </div>
        </Link>
      </div>

      {/* ================= FEATURED PRODUCTS ================= */}
      <div className="featured-products">
        <h2>Best Sellers</h2>
        <div className="product-grid">
          <div className="product-card">
            <img src="/image/11.jpg" alt="Chicken" />
            <h3>Broiler Chicken</h3>
            <p>Tender & fresh broiler chickens.</p>
            <Link to="/products" className="btn">View Product</Link>
          </div>
          <div className="product-card">
            <img src="/image/10.jpg" alt="Chicken" />
            <h3>Layer Chicken</h3>
            <p>Healthy layers for egg production.</p>
            <Link to="/products" className="btn">View Product</Link>
          </div>
          <div className="product-card">
            <img src="/image/3.jpg" alt="Chicken" />
            <h3>Poultry Feed</h3>
            <p>High-quality nutritious feed.</p>
            <Link to="/products" className="btn">View Product</Link>
          </div>
        </div>
      </div>

      {/* ================= WHY CHOOSE US ================= */}
      <div className="why-us">
        <h2>Why Choose Us</h2>
        <div className="why-grid">
          {commentOptions.map((option, index) => (
            <div
              key={index}
              className={`why-card link-like ${
                selectedIndex === index ? "selected" : ""
              }`}
              onClick={() => handleClick(index)}
            >
              {option}
            </div>
          ))}
        </div>

        {/* ================= OTHER COMMENT BOX ================= */}
        {selectedIndex === commentOptions.length - 1 && (
          <div className="customer-comments">
            <textarea
              value={otherComment}
              onChange={(e) => setOtherComment(e.target.value)}
              placeholder="Write your comment here..."
            ></textarea>
            <button className="btn" onClick={handleOtherSubmit}>
              Submit Comment
            </button>
          </div>
        )}
      </div>

      {/* ================= CUSTOMER RATING ================= */}
      <div className="rating-preview">
        <h2>Customer Satisfaction</h2>
        <p className="stars">⭐⭐⭐⭐⭐</p>
        <p className="rating-text">4.9 / 5 Based on Customer Reviews</p>
        <Link to="/about" className="btn btn-outline">
          Read Testimonials
        </Link>
      </div>

    </section>
  );
};

export default Home;
