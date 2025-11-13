import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Highlights from './components/Highlights';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Hero />
      <About />
      <Products />
      <Highlights />
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
