"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "447882762880";
  const message = encodeURIComponent("Hello Cart N Buy! I have a question about my order.");

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-6 right-6 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-all hover:scale-110 hover:shadow-2xl"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={32} className="fill-current" />
      {/* Tooltip */}
      <span className="absolute right-full top-1/2 mr-4 w-max -translate-y-1/2 scale-0 rounded-lg bg-navy px-3 py-1.5 text-xs font-bold text-white opacity-0 shadow-lg transition-all group-hover:scale-100 group-hover:opacity-100">
        Chat with us!
        {/* Arrow pointer */}
        <span className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-navy"></span>
      </span>
    </a>
  );
}
