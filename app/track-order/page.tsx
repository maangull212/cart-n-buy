"use client";

import { useState } from "react";
import { Package, Search, Truck, CheckCircle, Clock } from "lucide-react";

const DEMO_ORDERS = [
  { id: "CNB-2024-001", status: "Delivered", item: "Silicone Spatula Set", date: "12 Jun 2026", eta: "Delivered on 12 Jun" },
  { id: "CNB-2024-002", status: "In Transit", item: "Smart LED Bulb", date: "19 Jun 2026", eta: "Expected 23 Jun" },
  { id: "CNB-2024-003", status: "Processing", item: "Pet Grooming Kit", date: "21 Jun 2026", eta: "Expected 26 Jun" },
];

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [result, setResult] = useState<typeof DEMO_ORDERS[0] | null>(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = DEMO_ORDERS.find(
      (o) => o.id.toLowerCase() === orderNumber.trim().toLowerCase()
    );
    if (found) {
      setResult(found);
      setNotFound(false);
    } else {
      setResult(null);
      setNotFound(true);
    }
  };

  const statusIcon = (status: string) => {
    if (status === "Delivered") return <CheckCircle size={20} className="text-green-500" />;
    if (status === "In Transit") return <Truck size={20} className="text-blue" />;
    return <Clock size={20} className="text-yellow-500" />;
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue/10">
          <Package size={32} className="text-blue" />
        </div>
        <h1 className="font-display text-3xl font-bold text-navy">Track Your Order</h1>
        <p className="mt-3 text-gray-500">
          Enter your order number to see the latest status.
        </p>
      </div>

      <form onSubmit={handleSearch} className="flex overflow-hidden rounded-xl border border-gray-200 focus-within:border-blue">
        <input
          type="text"
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
          placeholder="e.g. CNB-2024-001 or CNB-2024-002"
          className="flex-1 px-5 py-3.5 text-sm outline-none placeholder:text-gray-400"
          required
        />
        <button
          type="submit"
          className="flex items-center gap-2 bg-blue px-6 text-sm font-bold text-white hover:bg-navy transition-colors"
        >
          <Search size={16} />
          Track
        </button>
      </form>

      <p className="mt-3 text-center text-xs text-gray-400">
        Try: <button type="button" onClick={() => setOrderNumber("CNB-2024-001")} className="underline hover:text-blue">CNB-2024-001</button>{" "}or{" "}
        <button type="button" onClick={() => setOrderNumber("CNB-2024-002")} className="underline hover:text-blue">CNB-2024-002</button>
      </p>

      {result && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card">
          <div className="bg-navy px-6 py-4 text-white">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Order Number</span>
              <span className="font-display font-bold">{result.id}</span>
            </div>
          </div>
          <div className="p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Item</span>
              <span className="font-medium text-navy">{result.item}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Order Date</span>
              <span className="font-medium text-navy">{result.date}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Status</span>
              <span className="flex items-center gap-2 font-semibold text-navy">
                {statusIcon(result.status)} {result.status}
              </span>
            </div>
            <div className="rounded-xl bg-cream p-4 text-sm font-medium text-navy text-center">
              {result.eta}
            </div>
          </div>
        </div>
      )}

      {notFound && (
        <div className="mt-8 rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
          <p className="font-semibold text-red-500">Order not found</p>
          <p className="mt-1 text-sm text-gray-500">Please check your order number and try again.</p>
        </div>
      )}
    </div>
  );
}
