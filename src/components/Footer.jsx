import React from "react";

const cols = [
  { heading: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap", "Status"] },
  { heading: "Company", links: ["About", "Blog", "Careers", "Press", "Contact"] },
  { heading: "Resources", links: ["Docs", "API Reference", "Integrations", "Templates", "Community"] },
  { heading: "Legal", links: ["Privacy", "Terms", "Security", "Cookies", "GDPR"] },
];

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
          {/* Brand col */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4 group">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-glow-primary group-hover:scale-110 transition-transform">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h4M3 5h7M3 11h5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                  <circle cx="12" cy="8" r="2" fill="white" opacity="0.7"/>
                </svg>
              </div>
              <span className="font-display font-bold text-xl text-text tracking-tight">flo<span className="text-primary">.</span></span>
            </a>
            <p className="font-body text-sm text-text-2 leading-relaxed mb-5">
              The project management tool that thinks like your team.
            </p>
            <div className="flex gap-3">
              {["𝕏", "in", "gh"].map((icon) => (
                <a key={icon} href="#" className="w-8 h-8 rounded-lg border border-border flex items-center justify-center font-mono text-xs text-muted hover:text-text hover:border-border-2 transition-all duration-200">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map((col) => (
            <div key={col.heading}>
              <p className="font-display font-bold text-sm text-text mb-4">{col.heading}</p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="font-body text-sm text-text-2 hover:text-text transition-colors duration-200">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
          <p className="font-mono text-xs text-muted">© {new Date().getFullYear()} Flo Inc. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
            <span className="font-mono text-xs text-muted">All systems operational</span>
          </div>
          <p className="font-mono text-xs text-muted">
            Built by{" "}
            <a href="#" className="text-primary-2 hover:text-primary transition-colors">MJ Elite Creatives</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
