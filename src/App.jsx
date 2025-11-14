import React, { useState, useEffect } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import Highlights from "./components/Highlights";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import MobileMenu from "./components/MobileMenu";
import BackToTop from "./components/BackToTop";
import FloatingContact from "./components/FloatingContact";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("hero"); // active section id

  useEffect(() => {
    const saved = localStorage.getItem("vg-darkMode");
    if (saved !== null) setDarkMode(saved === "true");
  }, []);

  useEffect(() => {
    localStorage.setItem("vg-darkMode", darkMode);
    document.documentElement.classList.toggle("vg-dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    const ids = ["hero", "about", "products", "highlights", "contact"];
    const observerOptions = { root: null, rootMargin: "0px 0px -30% 0px", threshold: 0.2 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id || "hero");
        }
      });
    }, observerOptions);

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "bg-primaryBg text-white" : "bg-white text-gray-900"}`}>
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm bg-transparent/30">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-[#ff7b00] flex items-center justify-center font-bold text-black">VG</div>
            <div>
              <a href="#hero" className="text-sm font-semibold">VyomGarud</a>
              <div className="text-xs text-gray-400 -mt-1">Advanced UAV Systems</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className={`transition ${active === "about" ? "text-white border-b-2 border-accent pb-1" : "text-gray-300 hover:text-white"}`}>About</a>
            <a href="#products" className={`transition ${active === "products" ? "text-white border-b-2 border-accent pb-1" : "text-gray-300 hover:text-white"}`}>Products</a>
            <a href="#highlights" className={`transition ${active === "highlights" ? "text-white border-b-2 border-accent pb-1" : "text-gray-300 hover:text-white"}`}>Highlights</a>
            <a href="#contact" className={`transition ${active === "contact" ? "text-white border-b-2 border-accent pb-1" : "text-gray-300 hover:text-white"}`}>Contact</a>
            <a href="#contact" className="ml-2 inline-block bg-accent text-black px-3 py-1 rounded text-sm font-semibold">Request Demo</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-pressed={darkMode}
              aria-label="Toggle dark mode"
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="p-2 rounded-full bg-accent text-black shadow-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
            >
              {darkMode ? "🌙" : "☀️"}
            </button>

            <div className="md:hidden">
              <button
                aria-label="Open menu"
                title="Open menu"
                onClick={() => setMenuOpen(true)}
                className="p-2 rounded-md text-gray-300 hover:text-white focus:outline-none"
              >
                ☰
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main className="pt-24">
        <div id="hero"><Hero /></div>
        <div id="about"><About /></div>
        <div id="products"><Products /></div>
        <div id="highlights"><Highlights /></div>
        <div id="contact"><Contact /></div>
        <Footer />
      </main>
      <BackToTop />
      <FloatingContact />
    </div>
  );
}

export default App;