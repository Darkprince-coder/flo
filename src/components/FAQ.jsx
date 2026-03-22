import React, { useState } from "react";
import useReveal from "../useReveal";

const faqs = [
  { q: "Is Flo really free to start?", a: "Yes the Starter plan is free forever for teams up to 5 people with no credit card required. You only upgrade when you need more power." },
  { q: "Can I import my existing projects?", a: "Absolutely. Flo supports one-click imports from Notion, Jira, Asana, Trello, Monday, and plain CSV. Your data maps automatically and we'll flag anything that needs a manual check." },
  { q: "How does the AI work?", a: "Flo's AI analyzes your team's velocity, past sprint data, and individual workloads to surface risks and suggest realistic deadlines. It learns over time and gets smarter the more your team uses it." },
  { q: "Is my data secure?", a: "Flo is SOC 2 Type II certified, GDPR compliant, and uses AES-256 encryption at rest and TLS 1.3 in transit. Enterprise plans include SAML SSO, audit logs, and dedicated data residency options." },
  { q: "What happens if I need to cancel?", a: "Cancel anytime, no questions asked. Your data remains accessible for 30 days after cancellation and you can export everything at any time in standard formats." },
  { q: "Do you offer discounts for nonprofits or startups?", a: "Yes we offer 50% off for registered nonprofits and early-stage startups (under $1M ARR). Reach out to our team with proof of status and we'll sort it out." },
];

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="font-display font-bold text-base text-text group-hover:text-primary-2 transition-colors duration-200 pr-6">
          {faq.q}
        </span>
        <span className={`w-7 h-7 rounded-full border border-border-2 flex items-center justify-center text-muted shrink-0 transition-all duration-300 ${isOpen ? "bg-primary border-primary rotate-45 text-white" : ""}`}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="6" y1="2" x2="6" y2="10"/><line x1="2" y1="6" x2="10" y2="6"/>
          </svg>
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-400 ${isOpen ? "max-h-40 pb-5" : "max-h-0"}`}>
        <p className="font-body text-sm text-text-2 leading-relaxed">{faq.a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(null);
  const ref = useReveal(0.1);

  return (
    <section id="faq" ref={ref} className="py-28">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border-2 bg-card mb-5">
            <span className="font-mono text-xs text-text-2">Got questions?</span>
          </div>
          <h2 className="reveal font-display font-black text-4xl md:text-5xl text-text leading-tight mb-4">
            Frequently asked <span className="text-gradient-primary">questions.</span>
          </h2>
        </div>

        <div className="reveal bg-card border border-border rounded-2xl px-8">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} isOpen={open === i} onToggle={() => setOpen(open === i ? null : i)} />
          ))}
        </div>

        <p className="reveal text-center font-body text-sm text-text-2 mt-8">
          Still have questions?{" "}
          <a href="#" className="text-primary-2 hover:text-primary transition-colors underline underline-offset-4">Talk to our team →</a>
        </p>
      </div>
    </section>
  );
}
