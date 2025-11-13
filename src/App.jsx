import React, { useState, useEffect } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import Highlights from "./components/Highlights";
import Footer from "./components/Footer";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"} transition duration-500`}>
      <div className="fixed top-4 right-6 z-50">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-3 rounded-full bg-indigo-500 hover:bg-indigo-600 text-white shadow-md transition"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>

      <Hero />
      <About />
      <Products />
      <Highlights />
      <Footer />
    </div>
  );
}

export default App;
