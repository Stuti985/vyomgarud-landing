import React from "react";
import { motion } from "framer-motion";

export default function MobileMenu({ open, onClose }) {
  if (!open) return null;

  return (
    <motion.aside
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed inset-y-0 right-0 z-50 w-11/12 max-w-sm bg-[#0c0f12] border-l border-[#1f242b] shadow-xl"
      aria-modal="true"
      role="dialog"
    >
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-[#ff7b00] flex items-center justify-center text-black font-bold">VG</div>
            <div>
              <div className="text-sm font-semibold">VyomGarud</div>
              <div className="text-xs text-gray-400 -mt-1">Advanced UAV Systems</div>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close menu"
            className="p-2 rounded-md text-gray-300 hover:text-white focus:outline-none"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-4 mt-2">
          <a href="#about" onClick={onClose} className="text-white text-lg">About</a>
          <a href="#products" onClick={onClose} className="text-white text-lg">Products</a>
          <a href="#highlights" onClick={onClose} className="text-white text-lg">Highlights</a>
          <a href="#contact" onClick={onClose} className="text-white text-lg">Contact</a>
          <a href="#contact" onClick={onClose} className="mt-4 inline-block bg-[#ff7b00] px-4 py-2 text-black rounded text-sm font-semibold">Request Demo</a>
        </nav>

        <div className="mt-auto text-sm text-gray-500">
          <div>© {new Date().getFullYear()} VyomGarud</div>
        </div>
      </div>
    </motion.aside>
  );
}
