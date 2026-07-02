import Image from "next/image";

export default function Logo({ className = "" }: { className?: string }) {
  const isDarkBg = className.includes("text-white") || className.includes("invert");

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <Image
        src="/logo.png"
        alt="Cart N Buy Logo"
        width={38}
        height={38}
        className="object-contain"
      />
      <span className={`font-display text-lg font-black uppercase tracking-widest ${isDarkBg ? "text-white" : "text-navy"}`}>
        Cart <span className={isDarkBg ? "text-white/80" : "text-blue"}>N</span> Buy
      </span>
    </div>
  );
}
