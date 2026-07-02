import { Suspense } from "react";
import type { Metadata } from "next";
import { Sora, Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import CartDrawer from "@/components/CartDrawer";
import Providers from "@/components/Providers";
import { DEFAULT_METADATA } from "@/lib/metadata";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
});

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = DEFAULT_METADATA;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable}`}>
      <body className={`${sora.variable} ${inter.variable} font-sans antialiased flex min-h-screen flex-col`}>
        <Providers>
          <CartProvider>
            <WishlistProvider>
              <Suspense fallback={<div className="h-16 bg-white border-b" />}>
                <Navbar />
              </Suspense>
              <CartDrawer />
              <main className="flex-1 pt-4">{children}</main>
              <Footer />
            </WishlistProvider>
          </CartProvider>
        </Providers>
      </body>
    </html>
  );
}
