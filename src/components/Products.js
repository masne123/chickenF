import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

const stripePromise = loadStripe("YOUR_STRIPE_PUBLISHABLE_KEY");

// Products
const products = [
  { id: 1, name: "Live Chicken", price: 15000, stock: 20, category: "Live Chickens", image: "/image/22.jpg", description: "Healthy live chicken." },
  { id: 2, name: "Broiler Chicken", price: 18000, stock: 15, category: "Live Chickens", image: "/image/13.jpg", description: "Tender broiler chicken." },
  { id: 3, name: "Chicken Meat", price: 12000, stock: 30, category: "Meat", image: "/image/6.jpg", description: "Fresh chicken meat." },
  { id: 4, name: "Poultry Feed", price: 8000, stock: 50, category: "Feeds", image: "/image/2.jpg", description: "Nutritious feed for chickens." },
];

// Stripe Checkout Form
const CheckoutForm = ({ amount, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    alert(`Payment of TZS ${amount.toLocaleString()} via Card successful!`);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "10px" }}>
      <CardElement />
      <button type="submit" className="btn btn-confirm" style={{ marginTop: "10px" }}>
        Pay TZS {amount.toLocaleString()} with Card
      </button>
    </form>
  );
};

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [location, setLocation] = useState("");
  const [cart, setCart] = useState([]);
  const [filter, setFilter] = useState("All");
  const [showPayment, setShowPayment] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleAddToCart = () => {
    if (!location) {
      alert("Please enter your delivery location.");
      return;
    }
    const existingItem = cart.find(item => item.product.id === selectedProduct.id);
    if (existingItem) {
      existingItem.quantity += Number(quantity);
      setCart([...cart]);
    } else {
      setCart([...cart, { product: selectedProduct, quantity: Number(quantity), location }]);
    }
    setSelectedProduct(null);
    setQuantity(1);
    setLocation("");
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const filteredProducts = filter === "All" ? products : products.filter(p => p.category === filter);

  const handlePaymentSuccess = () => {
    alert(`Payment successful via ${selectedPaymentMethod}!`);
    setCart([]);
    setShowPayment(false);
    setSelectedPaymentMethod("");
    setPhoneNumber("");
  };

  const handleMobilePayment = (method) => {
    setSelectedPaymentMethod(method);
    setPhoneNumber(""); // reset phone input
  };

  const handleMobilePaymentSubmit = () => {
    if (!phoneNumber) {
      alert("Please enter your phone number to verify payment.");
      return;
    }
    // Simulate mobile money verification
    alert(`Payment of TZS ${totalPrice.toLocaleString()} via ${selectedPaymentMethod} verified for number ${phoneNumber}`);
    handlePaymentSuccess();
  };

  return (
    <section className="section">
      <h2>Our Products</h2>
      <p>Fresh chickens, chicken meat, poultry feeds & equipment.</p>

      {/* Category Filters */}
      <div className="category-filters">
        {["All", "Live Chickens", "Meat", "Feeds"].map(cat => (
          <button
            key={cat}
            className={`btn ${filter === cat ? "btn-active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {filteredProducts.map(product => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">TZS {product.price.toLocaleString()}</p>
            <p className="stock">Stock: {product.stock}</p>
            <button className="btn" onClick={() => setSelectedProduct(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedProduct && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{selectedProduct.name}</h3>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <p>{selectedProduct.description}</p>
            <p className="price">Price: TZS {selectedProduct.price.toLocaleString()}</p>
            <p>Stock Available: {selectedProduct.stock}</p>

            <label>
              Quantity:
              <input
                type="number"
                min="1"
                max={selectedProduct.stock}
                value={quantity}
                onChange={(e) => setQuantity(Math.min(Number(e.target.value), selectedProduct.stock))}
              />
            </label>

            <label>
              Delivery Location:
              <input
                type="text"
                placeholder="Enter your location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </label>

            <div className="modal-buttons">
              <button className="btn btn-confirm" onClick={handleAddToCart}>Confirm Add to Cart</button>
              <button className="btn btn-cancel" onClick={() => setSelectedProduct(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Cart Summary */}
      {cart.length > 0 && (
        <div className="cart-summary">
          <h3>Cart Summary</h3>
          {cart.map((item, idx) => (
            <div key={idx} className="cart-item">
              <p>{item.product.name} x {item.quantity} ({item.location})</p>
              <p>TZS {(item.product.price * item.quantity).toLocaleString()}</p>
            </div>
          ))}
          <h4>Total: TZS {totalPrice.toLocaleString()}</h4>

          {/* Show Payment Options */}
          {!showPayment && (
            <button className="btn btn-confirm" onClick={() => setShowPayment(true)}>
              Proceed to Payment
            </button>
          )}

          {showPayment && (
            <div className="payment-methods">
              <h4>Select Payment Method:</h4>
              <div className="payment-buttons">
                <button className="btn" onClick={() => handleMobilePayment("Yas")}>Yas</button>
                <button className="btn" onClick={() => handleMobilePayment("Vodacom M-Pesa")}>Vodacom M-Pesa</button>
                <button className="btn" onClick={() => handleMobilePayment("Airtel Money")}>Airtel Money</button>
                <button className="btn" onClick={() => handleMobilePayment("Halotel Money")}>Halotel Money</button>
                <button className="btn" onClick={() => setSelectedPaymentMethod("Card")}>Card</button>
              </div>

              {/* Mobile Money Phone Input */}
              {selectedPaymentMethod && selectedPaymentMethod !== "Card" && (
                <div className="mobile-payment">
                  <label>
                    Enter your phone number for {selectedPaymentMethod}:
                    <input
                      type="text"
                      placeholder="e.g. 07XXXXXXXX"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                  </label>
                  <button className="btn btn-confirm" onClick={handleMobilePaymentSubmit}>
                    Pay TZS {totalPrice.toLocaleString()} with {selectedPaymentMethod}
                  </button>
                </div>
              )}

              {/* Stripe Card Payment */}
              {selectedPaymentMethod === "Card" && (
                <Elements stripe={stripePromise}>
                  <CheckoutForm amount={totalPrice} onSuccess={handlePaymentSuccess} />
                </Elements>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default Products;


// add new one