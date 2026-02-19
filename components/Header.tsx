"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronRight, Send } from "lucide-react";
import Logo from "./Logo";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Custom Bots", href: "/blog?category=Custom%20Strategies" },
    { name: "Popular/MT5", href: "/blog?category=MT5%20%26%20Popular%20Bots" },
    { name: "Gold & Crypto", href: "/blog?category=Gold%20%26%20Crypto" },
    { name: "Contact", href: "/contact" },
  ];

  const headerStyle: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    zIndex: 9999,
    isolation: "isolate",
    willChange: "backdrop-filter",
    transition: "all 0.3s ease",
    backgroundColor: scrolled ? "rgba(10, 15, 25, 0.55)" : "transparent",
    backdropFilter: scrolled ? "blur(16px)" : "none",
    WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
    borderBottom: scrolled
      ? "1px solid rgba(255, 255, 255, 0.08)"
      : "1px solid transparent",
    boxShadow: scrolled ? "0 8px 32px rgba(0, 0, 0, 0.4)" : "none",
  };

  return (
    <header style={headerStyle}>
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
          height: "80px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link href="/" className="group relative" style={{ zIndex: 50 }}>
          <Logo
            className="flex items-center gap-2"
            textClassName="text-xl sm:text-2xl transition-colors group-hover:text-gray-200"
            iconClassName="w-8 h-8 sm:w-10 sm:h-10"
          />
          <div className="absolute -inset-4 bg-neon-green/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group py-2"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-neon-green transition-all duration-300 group-hover:w-full shadow-[0_0_10px_#39ff14]" />
            </Link>
          ))}
        </nav>

        {/* Right Side Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="https://t.me/AlgoTradingBotSupport"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-400 hover:text-[#229ED9] transition-colors"
            aria-label="Telegram"
          >
            <Send className="w-5 h-5" />
          </Link>
          <Link
            href="/login"
            className="px-5 py-2 text-sm font-semibold text-white border border-white/20 rounded-full hover:bg-white/10 hover:border-white/40 transition-all duration-300"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="group px-6 py-2 text-sm font-bold text-white bg-neon-green rounded-full hover:scale-105 hover:shadow-[0_0_20px_rgba(57,255,20,0.6)] transition-all duration-300 flex items-center gap-2"
          >
            Get Started
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors"
          style={{ zIndex: 50 }}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 md:hidden ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        style={{ zIndex: 40 }}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[80%] max-w-sm bg-black border-l border-white/10 transform transition-transform duration-300 ease-out md:hidden flex flex-col pt-24 px-6 shadow-2xl ${isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        style={{ zIndex: 50 }}
      >
        <div className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-gray-300 hover:text-neon-green transition-colors border-b border-white/5 pb-4"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4">
          <Link
            href="/login"
            onClick={() => setIsOpen(false)}
            className="w-full py-3 text-center text-white border border-white/20 rounded-xl hover:bg-white/5 transition-colors font-semibold"
          >
            Login
          </Link>
          <Link
            href="/register"
            onClick={() => setIsOpen(false)}
            className="w-full py-3 text-center text-black bg-neon-green rounded-xl font-bold shadow-[0_0_15px_rgba(57,255,20,0.4)] hover:shadow-[0_0_25px_rgba(57,255,20,0.6)] transition-all"
          >
            Get Started Now
          </Link>
        </div>
      </div>
    </header>
  );
}
