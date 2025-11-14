import React from "react";

export default function FloatingContact() {
  const whatsapp = "https://wa.me/918881444693"; // example
  const mailto = "mailto:hello@vyomgarud.example";

  return (
    <div className="fixed right-6 bottom-20 z-50 flex flex-col gap-3 items-end">
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-green-600 text-black shadow-md hover:scale-105 transition"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M..."/></svg>
        Chat
      </a>

      <a
        href={mailto}
        className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-[#11151a] border border-[#1f242b] text-gray-200 shadow-md hover:bg-[#161b22] transition"
        aria-label="Send email"
        title="Send email"
      >
        Email
      </a>
    </div>
  );
}
