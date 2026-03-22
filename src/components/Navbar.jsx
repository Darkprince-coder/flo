import React, { useState, useEffect } from "react";

const links = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-bg/90 backdrop-blur-xl border-b border-border" : "bg-transparent"}`}>
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-glow-primary group-hover:scale-110 transition-transform duration-300">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h4M3 5h7M3 11h5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
              <circle cx="12" cy="8" r="2" fill="white" opacity="0.7"/>
            </svg>
          </div>
          <span className="font-display font-bold text-xl text-text tracking-tight">flo<span className="text-primary">.</span></span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="font-body text-sm text-text-2 hover:text-text transition-colors duration-200">{l.label}</a>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#" className="font-body text-sm text-text-2 hover:text-text transition-colors px-4 py-2">Log in</a>
          <a href="#pricing" className="font-body text-sm font-medium px-5 py-2.5 rounded-full bg-primary hover:bg-primary-2 text-white transition-colors duration-300 shadow-glow-primary">
            Start free →
          </a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 p-1">
          <span className={`block w-6 h-0.5 bg-text transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-text transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-text transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`md:hidden bg-surface border-b border-border overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-80" : "max-h-0"}`}>
        <ul className="flex flex-col px-6 py-5 gap-4">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} onClick={() => setMenuOpen(false)} className="font-body text-text-2 hover:text-text transition-colors">{l.label}</a>
            </li>
          ))}
          <li className="pt-2 flex flex-col gap-3">
            <a href="#" className="font-body text-sm text-text-2 hover:text-text transition-colors">Log in</a>
            <a href="#pricing" onClick={() => setMenuOpen(false)} className="inline-flex justify-center px-5 py-2.5 rounded-full bg-primary text-white text-sm font-medium hover:bg-primary-2 transition-colors">Start free →</a>
          </li>
        </ul>
      </div>
    </header>
  );
}
