import React from "react";
import Reveal from "./Reveal";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 px-6 md:px-20 bg-[#11151a] text-center text-white"
    >
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-bold tracking-wide mb-6">
          Contact Us
        </h2>
      </Reveal>

      <Reveal>
        <form className="max-w-md mx-auto flex flex-col gap-5 mt-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 bg-[#161b22] border border-[#1f242b] rounded-lg
                       text-gray-200 placeholder-gray-500 outline-none
                       focus:border-[#ff7b00] transition"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="p-3 bg-[#161b22] border border-[#1f242b] rounded-lg
                       text-gray-200 placeholder-gray-500 outline-none
                       focus:border-[#ff7b00] transition"
          />

          <textarea
            placeholder="Message"
            rows="4"
            className="p-3 bg-[#161b22] border border-[#1f242b] rounded-lg
                       text-gray-200 placeholder-gray-500 outline-none
                       focus:border-[#ff7b00] transition"
          ></textarea>

          <button
            className="bg-[#ff7b00] py-3 rounded-lg text-black font-semibold
                       hover:bg-[#ff7b00]/90 transition"
          >
            Send Message
          </button>
        </form>
      </Reveal>
    </section>
  );
};

export default Contact;
