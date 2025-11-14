import React, { useState } from "react";
import Reveal from "./Reveal";

const Contact = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;

    const subject = encodeURIComponent(`Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:hello@vyomgarud.example?subject=${subject}&body=${body}`;

    setSent(true);
    setTimeout(() => setSent(false), 3000);
    e.target.reset();
  };

  return (
    <section
      id="contact"
      className="py-20 px-6 md:px-20 bg-[#11151a] text-center text-white"
    >
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-bold tracking-wide mb-3">
          Contact Us
        </h2>
      </Reveal>

      <Reveal>
        <p className="text-gray-400 max-w-xl mx-auto mb-8">
          Have questions or want to discuss a project?  
          We’ll get back to you within 24 hours.
        </p>
      </Reveal>

      <Reveal>
        <form
          onSubmit={handleSubmit}
          className="max-w-md mx-auto flex flex-col gap-5 mt-4"
        >
          <input
            type="text"
            name="name"
            required
            placeholder="Your Name"
            className="p-3 bg-[#161b22] border border-[#1f242b] rounded-lg
                       text-gray-200 placeholder-gray-500 outline-none
                       focus:border-[#ff7b00] transition"
          />

          <input
            type="email"
            name="email"
            required
            placeholder="Your Email"
            className="p-3 bg-[#161b22] border border-[#1f242b] rounded-lg
                       text-gray-200 placeholder-gray-500 outline-none
                       focus:border-[#ff7b00] transition"
          />

          <textarea
            name="message"
            required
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

          {sent && (
            <p className="text-green-400 text-sm">
              ✔ Message prepared — Please check your email app!
            </p>
          )}
        </form>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="mt-10 text-gray-400 text-sm">
          <p>Email: <span className="text-gray-200">hello@vyomgarud.example</span></p>
          <p>Phone: <span className="text-gray-200">+91 88814 44693</span></p>
        </div>
      </Reveal>
    </section>
  );
};

export default Contact;