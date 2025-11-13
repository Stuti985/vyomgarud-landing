import React from "react";
import Hero from "./Hero";
import About from "./About";
import Products from "./Products";
import Highlights from "./Highlights";
import Footer from "./Footer";

function App() {
  return (
    <div className="bg-charcoal">
      <Hero />
      <About />
      <Products />
      <Highlights />
      <Footer />
    </div>
  );
}

export default App;
