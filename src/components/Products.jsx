import React from "react";

const products = [
  {
    title: "ReconX UAV",
    desc: "Long-range reconnaissance drone with AI-assisted navigation.",
  },
  {
    title: "Guardian VTOL",
    desc: "Hybrid drone for surveillance and payload delivery.",
  },
  {
    title: "Falcon AI",
    desc: "Fully autonomous defense-grade drone swarm system.",
  },
  {
    title: "AeroCommand",
    desc: "Integrated mission control software suite.",
  },
];

const Products = () => {
  return (
    <section className="py-20 px-6 md:px-20 bg-black text-center">
      <h2 className="text-3xl font-semibold mb-8 text-orange">Our Capabilities</h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p, i) => (
          <div
            key={i}
            className="bg-charcoal p-6 rounded-xl shadow-md hover:shadow-orange/30 transition"
          >
            <h3 className="text-xl font-semibold mb-2 text-white">{p.title}</h3>
            <p className="text-gray-400">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
