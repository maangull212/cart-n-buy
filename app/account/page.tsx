"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User, Mail, Lock, LogOut, ShoppingBag, Heart, Eye, EyeOff } from "lucide-react";
import Link from "next/link";

interface StoredUser {
  name: string;
  email: string;
}

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<StoredUser | null>(null);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("cart-n-buy-user");
      if (stored) setUser(JSON.parse(stored));
    } catch {}
  }, []);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) return setError("Please enter your name.");
    if (!email.includes("@")) return setError("Please enter a valid email.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");

    const newUser: StoredUser = { name: name.trim(), email: email.trim().toLowerCase() };
    localStorage.setItem("cart-n-buy-user", JSON.stringify(newUser));
    setUser(newUser);
    setSuccess(`Welcome, ${newUser.name}! Your account has been created.`);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const stored = localStorage.getItem("cart-n-buy-user");
    if (!stored) return setError("No account found. Please sign up first.");
    const existingUser: StoredUser = JSON.parse(stored);
    if (existingUser.email !== email.trim().toLowerCase())
      return setError("Email not found. Please check and try again.");
    if (password.length < 1) return setError("Please enter your password.");
    setUser(existingUser);
    setSuccess(`Welcome back, ${existingUser.name}!`);
  };

  const handleLogout = () => {
    setUser(null);
    setSuccess("");
    setEmail("");
    setPassword("");
    setName("");
  };

  // Logged in view
  if (user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card">
          {/* Header */}
          <div className="bg-navy px-8 py-8 text-white">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue text-2xl font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm text-gray-300">Welcome back</p>
                <h1 className="font-display text-2xl font-bold">{user.name}</h1>
                <p className="text-sm text-gray-300">{user.email}</p>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div className="grid grid-cols-2 gap-4 p-8">
            <Link
              href="/cart"
              className="flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition-all hover:border-blue hover:bg-cream"
            >
              <div className="rounded-lg bg-blue/10 p-2">
                <ShoppingBag size={20} className="text-blue" />
              </div>
              <div>
                <p className="font-semibold text-navy">My Cart</p>
                <p className="text-xs text-gray-500">View your cart</p>
              </div>
            </Link>

            <Link
              href="/wishlist"
              className="flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition-all hover:border-blue hover:bg-cream"
            >
              <div className="rounded-lg bg-red-50 p-2">
                <Heart size={20} className="text-red-400" />
              </div>
              <div>
                <p className="font-semibold text-navy">Wishlist</p>
                <p className="text-xs text-gray-500">Saved items</p>
              </div>
            </Link>

            <Link
              href="/track-order"
              className="flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition-all hover:border-blue hover:bg-cream"
            >
              <div className="rounded-lg bg-green-50 p-2">
                <User size={20} className="text-green-500" />
              </div>
              <div>
                <p className="font-semibold text-navy">Track Order</p>
                <p className="text-xs text-gray-500">Find your orders</p>
              </div>
            </Link>

            <Link
              href="/help"
              className="flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition-all hover:border-blue hover:bg-cream"
            >
              <div className="rounded-lg bg-yellow-50 p-2">
                <Mail size={20} className="text-yellow-500" />
              </div>
              <div>
                <p className="font-semibold text-navy">Help Centre</p>
                <p className="text-xs text-gray-500">Get support</p>
              </div>
            </Link>
          </div>

          <div className="border-t border-gray-100 px-8 pb-8">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-500 transition-colors hover:bg-red-50"
            >
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Auth form view
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card">
        {/* Header */}
        <div className="bg-navy px-8 py-8 text-center text-white">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue">
            <User size={28} />
          </div>
          <h1 className="font-display text-2xl font-bold">
            {mode === "login" ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="mt-1 text-sm text-gray-300">
            {mode === "login" ? "Sign in to your Cart N Buy account" : "Join Cart N Buy today"}
          </p>
        </div>

        {/* Toggle */}
        <div className="flex border-b border-gray-100">
          <button
            onClick={() => { setMode("login"); setError(""); }}
            className={`flex-1 py-3 text-sm font-semibold transition-colors ${
              mode === "login" ? "border-b-2 border-blue text-blue" : "text-gray-400 hover:text-navy"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setMode("signup"); setError(""); }}
            className={`flex-1 py-3 text-sm font-semibold transition-colors ${
              mode === "signup" ? "border-b-2 border-blue text-blue" : "text-gray-400 hover:text-navy"
            }`}
          >
            Create Account
          </button>
        </div>

        <form
          onSubmit={mode === "login" ? handleLogin : handleSignup}
          className="flex flex-col gap-4 p-8"
        >
          {mode === "signup" && (
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-navy">Full Name</label>
              <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 focus-within:border-blue">
                <User size={16} className="text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Smith"
                  className="flex-1 text-sm outline-none placeholder:text-gray-400"
                  required
                />
              </div>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-navy">Email Address</label>
            <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 focus-within:border-blue">
              <Mail size={16} className="text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 text-sm outline-none placeholder:text-gray-400"
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-navy">Password</label>
            <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 focus-within:border-blue">
              <Lock size={16} className="text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="flex-1 text-sm outline-none placeholder:text-gray-400"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400 hover:text-navy"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-500">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-600">
              {success}
            </div>
          )}

          <button
            type="submit"
            className="mt-2 w-full rounded-xl bg-blue py-3 text-sm font-bold text-white transition-colors hover:bg-navy active:scale-95"
          >
            {mode === "login" ? "Sign In" : "Create My Account"}
          </button>
        </form>
      </div>
    </div>
  );
}
