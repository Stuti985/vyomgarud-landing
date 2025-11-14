import React from "react";

function Footer() {
  return (
    <footer className="py-10 bg-[#0c0f12] border-t border-[#1f242b] text-center">
      <p className="text-gray-500 text-sm">
        © {new Date().getFullYear()} VyomGarud — Precision in Every Mission.
      </p>

      <div className="flex justify-center mt-4 gap-8 text-gray-400 text-sm">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#ff7b00] transition-colors duration-200"
        >
          Facebook
        </a>

        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#ff7b00] transition-colors duration-200"
        >
          Instagram
        </a>

        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#ff7b00] transition-colors duration-200"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}

export default Footer;
