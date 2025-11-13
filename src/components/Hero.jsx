import React from 'react';

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-charcoal text-white text-center px-4">
      <h1 className="text-5xl font-bold mb-4">VyomGarud</h1>
      <p className="text-xl mb-6">Advanced UAV Systems | Military-Grade Precision</p>
      <button className="bg-orange text-white px-6 py-3 rounded hover:bg-white hover:text-orange transition">Get Started</button>
    </section>
  );
}
