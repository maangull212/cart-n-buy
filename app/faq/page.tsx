"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "How long does delivery take?",
    a: "Standard UK delivery takes 3–5 working days. Express delivery (1–2 working days) is available at checkout for an additional fee.",
  },
  {
    q: "Is delivery really free?",
    a: "Yes! We offer free standard delivery on all orders over £35. Orders below £35 incur a flat £4.99 delivery fee.",
  },
  {
    q: "How do I return an item?",
    a: "We offer a hassle-free 30-day returns policy. Simply contact us at admin@cartnbuy.uk with your order number and we'll arrange a return.",
  },
  {
    q: "Are my payment details secure?",
    a: "Absolutely. All transactions are processed through a fully encrypted and PCI-compliant payment gateway. We never store your card details.",
  },
  {
    q: "Can I change or cancel my order?",
    a: "Orders can be amended or cancelled within 1 hour of placing them. After that, the order enters processing and cannot be changed. Please contact us immediately if you need to make changes.",
  },
  {
    q: "Do you ship internationally?",
    a: "Currently Cart N Buy ships within the United Kingdom only. We are working on expanding to Europe and beyond — stay tuned!",
  },
  {
    q: "What if my item arrives damaged?",
    a: "We're sorry to hear that! Please take a photo of the damage and email it to admin@cartnbuy.uk within 48 hours of delivery. We'll send a replacement or issue a full refund.",
  },
  {
    q: "How do I track my order?",
    a: "Once your order is dispatched, you'll receive an email with a tracking link. You can also visit our Track Order page at any time.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-card">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-semibold text-navy hover:bg-cream transition-colors"
      >
        <span>{q}</span>
        {open ? <ChevronUp size={16} className="text-blue shrink-0" /> : <ChevronDown size={16} className="text-gray-400 shrink-0" />}
      </button>
      {open && (
        <div className="border-t border-gray-100 px-6 py-4 text-sm leading-relaxed text-gray-600">
          {a}
        </div>
      )}
    </div>
  );
}

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue/10">
          <HelpCircle size={32} className="text-blue" />
        </div>
        <h1 className="font-display text-3xl font-bold text-navy">Frequently Asked Questions</h1>
        <p className="mt-3 text-gray-500">Everything you need to know about shopping with Cart N Buy.</p>
      </div>

      <div className="flex flex-col gap-3">
        {FAQS.map((faq, i) => (
          <FAQItem key={i} q={faq.q} a={faq.a} />
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-navy p-8 text-center text-white">
        <h2 className="font-display text-xl font-bold">Still have questions?</h2>
        <p className="mt-2 text-gray-300 text-sm">Our support team is ready to help you out.</p>
        <a
          href="/contact"
          className="mt-4 inline-block rounded-xl bg-blue px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-blue/80"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
}
