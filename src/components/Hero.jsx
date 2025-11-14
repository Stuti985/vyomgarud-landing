import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  const bgUrl =
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1600&auto=format&fit=crop&s=";

  return (
    <section
      id="hero"
      className="min-h-[80vh] flex items-center"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(12,15,18,0.65), rgba(17,21,26,0.6)), url('${bgUrl}')`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
      aria-label="VyomGarud hero"
    >
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="md:w-2/3 lg:w-1/2">
          <motion.h1
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-white font-montserrat tracking-tight drop-shadow-md"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            VyomGarud
          </motion.h1>

          <motion.p
            className="mt-4 text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            Precision. Power. Performance. — Redefining Aerial Autonomy.
          </motion.p>

          <motion.div
            className="mt-8 flex gap-4 items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            <motion.a
              href="#products"
              role="button"
              aria-label="Explore our drones"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-accent text-black font-semibold shadow-lg focus:outline-none focus:ring-2 focus:ring-accent/30 transition"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore Our Drones
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;