import React from "react";

// WhatsApp Floating Button Component
const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/255624556697"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        backgroundColor: "#25D366",
        color: "white",
        borderRadius: "50%",
        width: "60px",
        height: "60px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "30px",
        zIndex: 1000,
        textDecoration: "none",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
      }}
    >
      <i className="fab fa-whatsapp"></i>
      🟢
    </a>
  );
};

const Contact = () => {
  return (
    <>
      <section className="section show contact-section">
        <h1>📞 Contact Us</h1>
        <p>We would love to hear from you! Reach out to us for any inquiries or orders.</p>

        <div className="contact-container">
          {/* Contact Info */}
          <div className="contact-info">
            <div className="info-card">
              <h3>Phone</h3>
              <p>+255 624 556 697</p>
            </div>
            <div className="info-card">
              <h3>Email</h3>
              <p>support@chickenstore.com</p>
            </div>
            <div className="info-card">
              <h3>Address</h3>
              <p>P.O. Box 123, Dar es Salaam, Tanzania</p>
            </div>
            <div className="info-card">
              <h3>Store Hours</h3>
              <p>Mon-Sat: 7:00 AM - 6:00 PM</p>
              <p>Sun: Closed</p>
            </div>
            <div className="info-card">
              <h3>Follow Us</h3>
              <p>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a> |{" "}
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a> |{" "}
                <a href="https://wa.me/255624556697" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </p>
            </div>
            <div className="info-card">
              <h3>Directions</h3>
              <a 
                href="https://www.google.com/maps/dir/?api=1&destination=Dar+es+Salaam,+Tanzania" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit" className="btn">Send Message</button>
          </form>
        </div>

        {/* Map Section */}
        <div className="map-container">
          <h3>Our Locations & Delivery Area</h3>
          <iframe
            title="Main Store Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3974.377948065537!2d39.22464741429033!3d-6.792354995026006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c4b6b292e239d%3A0x123456789abcdef!2sChicken%20Farm!5e0!3m2!1sen!2stz!4v1702392325123!5m2!1sen!2stz"
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: "12px", marginTop: "20px" }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>

          <iframe
            title="Delivery Coverage"
            src="https://www.google.com/maps/d/embed?mid=YOUR_CUSTOM_MAP_ID&hl=en"
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: "12px", marginTop: "20px" }}
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />
    </>
  );
};

export default Contact;
