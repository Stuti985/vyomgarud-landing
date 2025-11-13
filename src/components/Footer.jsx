import React from "react";

function Footer() {
  return (
    <footer className="py-8 bg-gray-900 border-t border-gray-700 text-center">
      <p className="text-gray-400">
        © {new Date().getFullYear()} Vyom Garud. All Rights Reserved.
      </p>
      <div className="flex justify-center mt-4 gap-6 text-gray-400">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-indigo-400 transition"
        >
          Facebook
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-indigo-400 transition"
        >
          Instagram
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-indigo-400 transition"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}

export default Footer;
