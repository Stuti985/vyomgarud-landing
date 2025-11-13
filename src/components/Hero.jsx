import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="h-screen flex flex-col items-center justify-center text-center px-4 bg-gradient-to-b from-charcoal to-black">
      <motion.h1
        className="text-5xl md:text-7xl font-montserrat font-bold mb-4 text-orange"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        VyomGarud
      </motion.h1>
      <motion.p
        className="text-lg md:text-2xl max-w-2xl mb-6 text-gray-300"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Precision. Power. Performance. — Redefining Aerial Autonomy.
      </motion.p>
      <motion.button
        whileHover={{ scale: 1.05 }}
        className="bg-orange text-white px-8 py-3 rounded-full font-semibold"
      >
        Explore Our Drones
      </motion.button>
    </section>
  );
};

export default Hero;
