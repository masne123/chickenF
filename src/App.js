// // add new one




// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// // Pages
// import Home from "./components/Home";
// import About from "./components/About";
// import Products from "./components/Products";
// import Gallery from "./components/Gallery";
// import Contact from "./components/Contact";

// // Navbar
// import Navbar from "./components/Navbar";

// import "./App.css";


// // Scroll Fade-in Hook
// import { useEffect } from "react";

// function useScrollReveal() {
//   useEffect(() => {
//     const sections = document.querySelectorAll(".section");
    
//     const revealSections = () => {
//       const triggerBottom = window.innerHeight * 0.85;
//       sections.forEach(section => {
//         const top = section.getBoundingClientRect().top;
//         if (top < triggerBottom) section.classList.add("show");
//       });
//     };

//     window.addEventListener("scroll", revealSections);
//     window.addEventListener("load", revealSections);

//     return () => {
//       window.removeEventListener("scroll", revealSections);
//       window.removeEventListener("load", revealSections);
//     };
//   }, []);
// }
// function App() {
//   useScrollReveal();

//   return (
//     <BrowserRouter>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/products" element={<Products />} />
//         <Route path="/gallery" element={<Gallery />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;



// add new one 


// App.js
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Home from "./components/Home";
import About from "./components/About";
import Products from "./components/Products";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";

// add new one for login and register user
import Login from "./components/Login";
import Register from "./components/Register";

// Navbar
import Navbar from "./components/Navbar";

import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
      <Navbar toggleDarkMode={toggleDarkMode} />
      <Routes>
        {/* add new one for register and login page */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
