import React from "react";

export default function Footer() {
  return (
    <footer className="py-10 px-4 bg-gray-800 text-center text-white">
      <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
      <p className="mb-4">Email: info@vyomgarud.com | Phone: +91 8881444693</p>
      <form className="flex flex-col max-w-md mx-auto gap-4">
        <input
          type="text"
          placeholder="Name"
          className="p-3 rounded text-black"
        />
        <input
          type="email"
          placeholder="Email"
          className="p-3 rounded text-black"
        />
        <textarea
          placeholder="Message"
          className="p-3 rounded text-black"
        />
        <button className="bg-orange text-white px-6 py-3 rounded hover:bg-white hover:text-orange transition">
          Send
        </button>
      </form>
      <p className="mt-6 text-gray-400">© 2025 VyomGarud. All rights reserved.</p>
    </footer>
  );
}
