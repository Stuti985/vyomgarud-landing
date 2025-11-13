import React from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "../utils/motion";

function About() {
  return (
    <motion.section
      className="py-20 bg-gray-800 text-center"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <h2 className="text-4xl font-bold mb-6 text-indigo-400">About Us</h2>
      <p className="max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
        At <span className="text-indigo-400">Vyom Garud</span>, we blend creativity and
        innovation to craft meaningful digital experiences.
      </p>
    </motion.section>
  );
}

export default About;
