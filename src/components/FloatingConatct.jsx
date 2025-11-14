import React from "react";

export default function FloatingContact() {
  const whatsappNumber = "+91 8881444693";
  const whatsappLink = "https://wa.me/918881444693"; 
  const emailLink = "mailto:hello@vyomgarud.example";

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText("+918881444693");
      alert("Phone number copied: +91 8881444693");
    } catch {
      alert("Copy failed! Please copy manually.");
    }
  };

  return (
    <div className="fixed right-5 bottom-6 z-50 flex flex-col gap-3 items-end">

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-600 text-black font-medium shadow-lg hover:scale-105 transition"
      >
        <span>WhatsApp</span>
      </a>

      <a
        href={emailLink}
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#161b22] border border-[#1f242b] 
                   text-gray-200 font-medium shadow-md hover:bg-[#1b2027] transition"
      >
        <span>Email</span>
      </a>

      <button
        onClick={copyNumber}
        className="px-4 py-2 rounded-full bg-[#11151a] border border-[#1f242b] text-gray-300 
                   hover:bg-[#161b22] hover:text-white transition shadow-md"
      >
        Copy Number
      </button>

    </div>
  );
}