
// add new one 


import React, { useEffect } from "react";

const About = () => {
  useEffect(() => {
    const sections = document.querySelectorAll(".fade-section");

    const reveal = () => {
      const triggerBottom = window.innerHeight * 0.85;
      sections.forEach((section) => {
        const top = section.getBoundingClientRect().top;
        if (top < triggerBottom) section.classList.add("show");
      });
    };

    reveal();
    window.addEventListener("scroll", reveal);
    return () => window.removeEventListener("scroll", reveal);
  }, []);

  return (
    <section className="about-page">

      {/* HERO */}
      <div className="hero fade-section">
        <h1>🐔 About Chicken Online Shop</h1>
        <p>Fresh, healthy, and high-quality poultry products</p>
      </div>

      {/* INFO CARDS */}
      <div className="about-cards fade-section">
        <div className="card">
          <h2>Fresh Chickens</h2>
          <p>Healthy chickens raised with proper nutrition.</p>
        </div>
        <div className="card">
          <h2>Sustainable Farming</h2>
          <p>Eco-friendly and humane farming practices.</p>
        </div>
        <div className="card">
          <h2>Quality Assurance</h2>
          <p>Strict hygiene and quality checks.</p>
        </div>
      </div>

      {/* VIDEO SECTION */}
      <div className="about-videos fade-section">
        <h2>🎥 Our Poultry Videos</h2>

        <div className="video-grid">

          {/* VIDEO 1 */}
          <div className="video-card">
            <h4>Farm Tour</h4>
            <iframe
              src="https://www.youtube.com/embed/G4G6zH2x6P0"
              title="Farm Tour"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          {/* VIDEO 2 */}
          <div className="video-card">
            <h4>Chicken Farming Business</h4>
            <iframe
              src="https://www.youtube.com/embed/H1q5ZyE8D8c"
              title="Chicken Farming Business"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          {/* VIDEO 3 */}
          <div className="video-card">
            <h4>Egg Production Process</h4>
            <iframe
              src="https://www.youtube.com/embed/9H5bZ1gRZ7U"
              title="Egg Production"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

        </div>
      </div>

      {/* TESTIMONIALS + IMAGE */}
      <div className="about-split fade-section">

        {/* LEFT */}
        <div className="about-left">
          <h2>Customer Testimonials</h2>

          <div className="testimonial-card">
            <span>★★★★★</span>
            <p>"Best quality chickens ever!"</p>
            <h4>- John M.</h4>
          </div>

          <div className="testimonial-card">
            <span>★★★★★</span>
            <p>"Reliable farm and excellent feed."</p>
            <h4>- Aisha K.</h4>
          </div>
        </div>

        {/* RIGHT */}
        <div className="about-right">
          <img src="/image/2.jpg" alt="Poultry Farm" />
        </div>

      </div>

    </section>
  );
};

export default About;
