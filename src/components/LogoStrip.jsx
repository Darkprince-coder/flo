import React from "react";

const logos = [
  "Acme Corp","Veritas","Strata","Nuvo","Korex","Pulse","Orbit","Fenix",
  "Acme Corp","Veritas","Strata","Nuvo","Korex","Pulse","Orbit","Fenix",
];

export default function LogoStrip() {
  return (
    <div className="border-y border-border py-10 overflow-hidden">
      <p className="text-center font-mono text-xs text-muted uppercase tracking-widest mb-8">Trusted by teams at</p>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />
        <div className="flex animate-marquee whitespace-nowrap" style={{ width: "max-content" }}>
          {logos.map((name, i) => (
            <div key={i} className="inline-flex items-center mx-10">
              <span className="font-display font-bold text-lg text-muted/90 hover:text-muted transition-colors duration-300 tracking-tight">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
