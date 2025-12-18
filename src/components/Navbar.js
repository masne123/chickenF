import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ onSearch }) => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const scrollToSection = (id) => {
    navigate("/about");
    setTimeout(() => {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection(id);
        setDropdownOpen(false);
      }
    }, 300);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim() !== "") {
      if (onSearch) onSearch(searchTerm);
      navigate("/products");
    }
  };

  const toggleMode = () => {
    setDarkMode(!darkMode);
    document.body.style.background = !darkMode ? "#121212" : "#fff";
    document.body.style.color = !darkMode ? "#fff" : "#000";
  };

  useEffect(() => {
    const onScroll = () => {
      const video = document.getElementById("about-video");
      const testimonials = document.getElementById("about-testimonials");
      if (!video || !testimonials) return;

      const vTop = video.getBoundingClientRect().top;
      const tTop = testimonials.getBoundingClientRect().top;

      if (vTop <= 120 && tTop > 120) {
        setActiveSection("about-video");
      } else if (tTop <= 120) {
        setActiveSection("about-testimonials");
      } else {
        setActiveSection("");
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="navbar"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 25px",
        backgroundColor: darkMode ? "#1f1f1f" : "#5e5f5fff",
        color: darkMode ? "#fff" : "#000",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      {/* Left Section: Links */}
      <ul style={{ display: "flex", gap: "20px", listStyle: "none", margin: 0, padding: 0 }}>
        <li><Link to="/">Home</Link></li>

        {/* ABOUT DROPDOWN */}
        <li className="dropdown" style={{ position: "relative" }}>
          <span
            onClick={() => setDropdownOpen(!dropdownOpen)}
            style={{ cursor: "pointer", fontSize: "1rem" }}
          >
            About ▾
          </span>
          {dropdownOpen && (
            <ul
              className="dropdown-menu"
              style={{
                position: "absolute",
                background: darkMode ? "#333" : "#0c0c0cff",
                padding: "10px",
                listStyle: "none",
                top: "100%",
                left: 0,
                boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
              }}
            >
              <li
                className={activeSection === "about-video" ? "active" : ""}
                onClick={() => scrollToSection("about-video")}
                style={{ padding: "5px 0", cursor: "pointer" }}
              >
                🎥 Farm Video
              </li>
              <li
                className={activeSection === "about-testimonials" ? "active" : ""}
                onClick={() => scrollToSection("about-testimonials")}
                style={{ padding: "5px 0", cursor: "pointer" }}
              >
                ⭐ Testimonials
              </li>
            </ul>
          )}
        </li>

        <li><Link to="/products">Products</Link></li>
        <li><Link to="/gallery">Gallery</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      {/* Center Section: Search */}
      <form onSubmit={handleSearch} style={{ display: "flex", alignItems: "center" }}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "8px 15px",
            borderRadius: "5px 0 0 5px",
            border: "1px solid #ccc",
            fontSize: "1rem",
            width: "180px",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "8px 15px",
            border: "1px solid #ccc",
            borderLeft: "none",
            borderRadius: "0 5px 5px 0",
            backgroundColor: darkMode ? "#555" : "#333",
            color: "#fff",
            fontSize: "1rem",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          🔍
        </button>
      </form>

      {/* Right Section: Attractive Mode Toggle */}
      <div
        onClick={toggleMode}
        style={{
          cursor: "pointer",
          width: "50px",
          height: "25px",
          borderRadius: "15px",
          backgroundColor: darkMode ? "#4caf50" : "#ccc",
          position: "relative",
          transition: "background-color 0.3s",

          marginRight: "70px" 
        }}
      >
        {/* Circle inside toggle */}
        <div
          style={{
            position: "absolute",
            top: "2px",
            left: darkMode ? "26px" : "2px",
            width: "21px",
            height: "21px",
            borderRadius: "50%",
            backgroundColor: "#fff",
            transition: "left 0.3s",
            boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
          }}
        ></div>
      </div>
    </nav>
  );
};

export default Navbar;



// add new on 



