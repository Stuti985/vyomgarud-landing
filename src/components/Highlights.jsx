import React from "react";
import { motion } from "framer-motion";

const highlights = [
  "Precision Engineering",
  "Advanced Autonomy",
  "Military-Grade Reliability",
];

export default function Highlights() {
  return (
    <section className="py-20 px-4 bg-gray-900 text-center text-white">
      <h2 className="text-3xl font-semibold mb-10">Why Choose Us</h2>
      <div className="flex flex-col md:flex-row justify-center gap-8">
        {highlights.map((h, i) => (
          <motion.div
            key={i}
            className="bg-gray-800 p-6 rounded shadow-md flex-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
          >
            {h}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
