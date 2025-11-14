import React from "react";
import Reveal from "./Reveal";

const About = () => {
  return (
    <section
      id="about"
      className="py-20 px-6 md:px-20 bg-[#11151a] text-center"
    >
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-wide">
          About Us
        </h2>
      </Reveal>

      <Reveal>
        <p className="max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
          VyomGarud builds next-generation UAV systems with advanced autonomy,
          battlefield-ready durability, and precision engineering. Our mission
          is to deliver dependable aerial systems that empower defence,
          surveillance, and industrial operations worldwide.
        </p>
      </Reveal>
    </section>
  );
};

export default About;
