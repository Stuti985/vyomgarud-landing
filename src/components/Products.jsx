import React from "react";
import { motion } from "framer-motion";

const products = [
  { title: "Surveillance Drones", desc: "High-altitude, long-endurance UAVs." },
  { title: "Combat Drones", desc: "Precision UAVs for tactical operations." },
  { title: "Autonomous Systems", desc: "AI-driven navigation and planning." },
];

export default function Products() {
  return (
    <section className="py-20 px-4 bg-gray-800 text-white text-center">
      <h2 className="text-3xl font-semibold mb-10">Our Capabilities</h2>
      <div className="flex flex-col md:flex-row justify-center gap-8">
        {products.map((p, i) => (
          <motion.div
            key={i}
            className="bg-gray-900 p-6 rounded shadow-lg flex-1"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
          >
            <h3 className="text-xl font-bold mb-2">{p.title}</h3>
            <p className="text-gray-300">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
