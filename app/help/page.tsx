"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, MessageCircle, Phone, Mail } from "lucide-react";
import Link from "next/link";

const HELP_TOPICS = [
  {
    title: "Ordering & Payment",
    items: [
      { q: "How do I place an order?", a: "Browse our shop, add items to your cart, and proceed to checkout. You can pay securely using your card or other payment methods." },
      { q: "What payment methods do you accept?", a: "We accept Visa, MasterCard, American Express, and PayPal. All payments are encrypted and secure." },
    ],
  },
  {
    title: "Delivery & Shipping",
    items: [
      { q: "How long does delivery take?", a: "Standard UK delivery takes 3–5 working days. Express delivery (1–2 working days) is available for an extra fee." },
      { q: "Do you offer free delivery?", a: "Yes! Orders over £35 qualify for free standard delivery." },
    ],
  },
  {
    title: "Returns & Refunds",
    items: [
      { q: "What is your returns policy?", a: "We offer a 30-day hassle-free returns policy. Items must be unused and in original packaging." },
      { q: "How long do refunds take?", a: "Refunds are typically processed within 5–7 working days after we receive the returned item." },
    ],
  },
];

function HelpItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-3 text-left text-sm font-medium text-navy hover:text-blue transition-colors"
      >
        {q}
        {open ? <ChevronUp size={14} className="text-blue shrink-0" /> : <ChevronDown size={14} className="text-gray-400 shrink-0" />}
      </button>
      {open && <p className="pb-3 text-sm leading-relaxed text-gray-600">{a}</p>}
    </div>
  );
}

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <div className="mb-10 text-center">
        <h1 className="font-display text-3xl font-bold text-navy">Help Centre</h1>
        <p className="mt-3 text-gray-500">Find answers or get in touch with our support team.</p>
      </div>

      {/* Quick contact */}
      <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Link
          href="/contact"
          className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-5 shadow-card transition-all hover:border-blue hover:bg-cream"
        >
          <div className="rounded-lg bg-blue/10 p-2.5"><MessageCircle size={20} className="text-blue" /></div>
          <div>
            <p className="font-semibold text-navy">Live Chat</p>
            <p className="text-xs text-gray-500">Get instant help</p>
          </div>
        </Link>

        <a
          href="tel:+447882762880"
          className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-5 shadow-card transition-all hover:border-blue hover:bg-cream"
        >
          <div className="rounded-lg bg-green-50 p-2.5"><Phone size={20} className="text-green-500" /></div>
          <div>
            <p className="font-semibold text-navy">+44 7882762880</p>
            <p className="text-xs text-gray-500">Mon–Fri, 9am–5pm</p>
          </div>
        </a>

        <a
          href="mailto:admin@cartnbuy.uk"
          className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-5 shadow-card transition-all hover:border-blue hover:bg-cream"
        >
          <div className="rounded-lg bg-yellow-50 p-2.5"><Mail size={20} className="text-yellow-500" /></div>
          <div>
            <p className="font-semibold text-navy">Email Us</p>
            <p className="text-xs text-gray-500">admin@cartnbuy.uk</p>
          </div>
        </a>
      </div>

      {/* Help topics */}
      <div className="flex flex-col gap-4">
        {HELP_TOPICS.map((topic) => (
          <div key={topic.title} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card">
            <h2 className="border-b border-gray-100 px-6 py-4 font-display text-base font-bold text-navy">
              {topic.title}
            </h2>
            <div className="px-6 py-2">
              {topic.items.map((item, i) => (
                <HelpItem key={i} q={item.q} a={item.a} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
