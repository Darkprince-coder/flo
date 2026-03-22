import React from "react";
import useReveal from "../useReveal";

export default function CTA() {
  const ref = useReveal(0.1);
  return (
    <section ref={ref} className="py-28 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(91,110,245,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(91,110,245,0.04)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        {/* Spinning ring decoration */}
        <div className="relative inline-flex items-center justify-center mb-8">
          <div className="w-24 h-24 rounded-full border border-dashed border-primary/20 animate-spin-slow absolute" />
          <div className="w-16 h-16 rounded-full border border-dashed border-secondary/20 animate-spin-slow absolute" style={{ animationDirection: "reverse", animationDuration: "10s" }} />
          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-glow-primary relative z-10">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="white" opacity="0.9"/>
            </svg>
          </div>
        </div>

        <h2 className="reveal font-display font-black text-4xl md:text-6xl text-text leading-tight mb-6">
          Ready to make your team{" "}
          <span className="shimmer-text">flow?</span>
        </h2>
        <p className="reveal font-body text-lg text-text-2 max-w-xl mx-auto leading-relaxed mb-10">
          Join 4,200+ teams already using Flo. Start for free today no credit card, no setup fees, no nonsense.
        </p>

        <div className="reveal flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <a href="#pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-primary hover:bg-primary-2 text-white font-body font-medium text-base transition-all duration-300 shadow-glow-primary hover:scale-105">
            Start for free
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
          <a href="#"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full border border-border-2 text-text-2 hover:text-text hover:border-primary/40 font-body font-medium text-base transition-all duration-300">
            Book a demo
          </a>
        </div>

        {/* Trust signals */}
        <div className="reveal flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-muted">
          {["No credit card required", "Free 14-day trial", "Cancel anytime", "SOC 2 certified"].map((t) => (
            <span key={t} className="flex items-center gap-1.5">
              <span className="text-secondary">✓</span> {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
