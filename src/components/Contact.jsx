import React from "react";

const Contact = () => {
  return (
    <section className="py-20 px-6 md:px-20 bg-black text-center">
      <h2 className="text-3xl font-semibold mb-6 text-orange">Contact Us</h2>
      <form className="max-w-md mx-auto flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="p-3 bg-charcoal rounded-lg outline-none text-white"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="p-3 bg-charcoal rounded-lg outline-none text-white"
        />
        <textarea
          placeholder="Message"
          className="p-3 bg-charcoal rounded-lg outline-none text-white"
          rows="4"
        ></textarea>
        <button className="bg-orange py-3 rounded-lg font-semibold text-white hover:bg-orange/80 transition">
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
