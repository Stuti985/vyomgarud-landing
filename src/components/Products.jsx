import React from "react";
import Reveal from "./Reveal";
import { motion } from "framer-motion";

function Products() {
  const products = [
    { name: "Aerial Survey Drone", desc: "High accuracy mapping." },
    { name: "Agriculture Drone", desc: "Smart crop monitoring." },
    { name: "Defense Drone", desc: "High-security surveillance." }
  ];

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="py-24 px-6 bg-[#0f1216] text-white"
    >
      <div className="max-w-6xl mx-auto">

        <Reveal>
          <h2 id="products-heading" className="text-3xl md:text-4xl font-bold text-center tracking-wide mb-8">
            Our Products
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10 mt-6">
          {products.map((p, idx) => (
            <Reveal key={idx}>
              <motion.article
                whileHover={{ translateY: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className="bg-[#161b22] p-6 md:p-8 rounded-xl border border-[#1f242b]
                           shadow-card hover:shadow-cardHover hover:border-[#ff7b00]/30 transition"
                aria-labelledby={`product-${idx}`}
              >
                <h3 id={`product-${idx}`} className="text-lg md:text-xl font-semibold text-white">
                  {p.name}
                </h3>
                <p className="text-gray-400 mt-3">{p.desc}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Products;