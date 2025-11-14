import React from "react";
import Reveal from "./Reveal";
import { motion } from "framer-motion";

function Highlights() {
  const items = [
    {
      title: "High Performance",
      desc: "Optimized for speed, endurance & field reliability."
    },
    {
      title: "Autonomous Flying",
      desc: "AI-powered navigation with obstacle avoidance and RTK support."
    },
    {
      title: "Real-Time Streaming",
      desc: "Secure 4K low-latency transmission for accurate situational awareness."
    }
  ];

  return (
    <section
      id="highlights"
      className="py-24 bg-[#0f1216] text-white px-6"
    >
      <div className="max-w-6xl mx-auto">

        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center tracking-wide mb-10">
            Highlights
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 mt-4">
          {items.map((it, i) => (
            <Reveal key={i}>
              <motion.article
                whileHover={{ translateY: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 210, damping: 18 }}
                className="bg-[#161b22] p-7 md:p-8 rounded-2xl border border-[#1f242b]
                           shadow-md hover:shadow-cardHover hover:border-[#ff7b00]/40 
                           transition duration-300"
                aria-labelledby={`highlight-${i}`}
              >
                <div className="flex items-start gap-4">

                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center
                               bg-[#121416] border border-[#23272c] shadow-inner"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6 text-[#ff7b00]"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016.764 3H3.236a2 2 0 00-1.233 2.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <div>
                    <h3
                      id={`highlight-${i}`}
                      className="text-lg md:text-xl font-semibold text-white"
                    >
                      {it.title}
                    </h3>
                    <p className="mt-2 text-gray-400 leading-relaxed">
                      {it.desc}
                    </p>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Highlights;