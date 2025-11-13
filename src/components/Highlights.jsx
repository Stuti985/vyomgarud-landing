import React from "react";

const Highlights = () => {
  return (
    <section className="py-16 px-6 md:px-20 text-center bg-charcoal">
      <h2 className="text-3xl font-semibold mb-8 text-orange">Why VyomGarud?</h2>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="p-6 bg-black rounded-lg">
          <h3 className="text-xl font-semibold mb-2">Military Precision</h3>
          <p className="text-gray-400">Built to perform in the toughest missions.</p>
        </div>
        <div className="p-6 bg-black rounded-lg">
          <h3 className="text-xl font-semibold mb-2">Autonomous Intelligence</h3>
          <p className="text-gray-400">AI-driven flight control and decision-making.</p>
        </div>
        <div className="p-6 bg-black rounded-lg">
          <h3 className="text-xl font-semibold mb-2">Scalable Systems</h3>
          <p className="text-gray-400">From tactical UAVs to fleet operations.</p>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
