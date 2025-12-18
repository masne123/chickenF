import React, { useState } from "react";

const Home = () => {
  const galleryImages = [
    "/image/2.jpg",
    "/image/3.jpg",
    "/image/4.jpg",
    "/image/6.jpg",
    "/image/8.jpg",
    "/image/9.jpg",
    
  ];

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [location, setLocation] = useState("");

  const handleAddToCart = () => {
    if (!location) {
      alert("Please enter your delivery location.");
      return;
    }
    alert(
      `Added to cart:\nProduct: ${selectedProduct}\nQuantity: ${quantity}\nDelivery Location: ${location}`
    );
    setSelectedProduct(null);
    setQuantity(1);
    setLocation("");
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <h1>🐔 Chicken Online Shop</h1>
        <p>Fresh chickens, feeds & poultry equipment delivered to you.</p>
      </section>

      {/* Gallery */}
      <section className="section">
        <h2>Farm Gallery</h2>
        <div className="gallery-grid">
          {galleryImages.map((img, idx) => (
            <div className="gallery-card" key={idx}>
              <img
                src={img}
                alt={`Gallery ${idx + 1}`}
                onClick={() => setSelectedProduct(img)}
                style={{ cursor: "pointer" }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Add to Cart Modal */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
          >
            <h3>Product Details</h3>
            <img src={selectedProduct} alt="Selected Product" />
            <div className="modal-inputs">
              <label>
                Quantity:
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </label>
              <label>
                Delivery Location:
                <input
                  type="text"
                  placeholder="Enter your delivery location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </label>
            </div>
            <div className="modal-buttons">
              <button onClick={handleAddToCart}>Confirm Add to Cart</button>
              <button onClick={() => setSelectedProduct(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
