"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <div className="mb-10 text-center">
        <h1 className="font-display text-3xl font-bold text-navy">Contact Us</h1>
        <p className="mt-3 text-gray-500">We'd love to hear from you. Send us a message and we'll respond within 24 hours.</p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {/* Contact info */}
        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-card">
            <div className="rounded-lg bg-blue/10 p-2.5">
              <Mail size={20} className="text-blue" />
            </div>
            <div>
              <p className="font-semibold text-navy">Email</p>
              <p className="text-sm text-gray-500">admin@cartnbuy.uk</p>
              <p className="text-xs text-gray-400 mt-0.5">Mon–Fri, 9am–5pm</p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-card">
            <div className="rounded-lg bg-green-50 p-2.5">
              <Phone size={20} className="text-green-500" />
            </div>
            <div>
              <p className="font-semibold text-navy">Phone</p>
              <a href="tel:+447882762880" className="text-sm font-medium text-green-600 hover:text-green-700 transition-colors">+44 7882762880</a>
              <p className="text-xs text-gray-400 mt-0.5">Mon–Fri, 9am–5pm</p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-card">
            <div className="rounded-lg bg-yellow-50 p-2.5">
              <MapPin size={20} className="text-yellow-500" />
            </div>
            <div>
              <p className="font-semibold text-navy">Address</p>
              <p className="text-sm text-gray-500">159b</p>
              <p className="text-sm text-gray-500">Ilford, UK</p>
            </div>
          </div>
        </div>

        {/* Contact form */}
        <div className="md:col-span-2">
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-green-100 bg-green-50 p-12 text-center">
              <CheckCircle size={48} className="text-green-500" />
              <h2 className="font-display text-xl font-bold text-navy">Message Sent!</h2>
              <p className="text-gray-500 text-sm">
                Thank you for reaching out. Our team will get back to you within 24 hours.
              </p>
              <button
                onClick={() => { setSent(false); setName(""); setEmail(""); setSubject(""); setMessage(""); }}
                className="rounded-xl bg-blue px-5 py-2.5 text-sm font-bold text-white hover:bg-navy transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-8 shadow-card"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-navy">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="John Smith"
                    className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-blue"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-navy">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="you@example.com"
                    className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-blue"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-navy">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                  placeholder="What's this about?"
                  className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-blue"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-navy">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  placeholder="Tell us how we can help..."
                  className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-blue resize-none"
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-blue py-3 text-sm font-bold text-white transition-colors hover:bg-navy active:scale-95"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
