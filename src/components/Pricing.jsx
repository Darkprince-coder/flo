import React, { useState } from "react";
import useReveal from "../useReveal";

const plans = [
  {
    name: "Starter",
    price: { monthly: 0, yearly: 0 },
    desc: "For small teams just getting started.",
    features: ["Up to 5 members", "3 active projects", "Basic task management", "5 GB storage", "Email support"],
    cta: "Get started free",
    highlight: false,
    ctaStyle: "border border-border-2 text-text hover:border-primary/50 hover:text-primary transition-all duration-300",
  },
  {
    name: "Pro",
    price: { monthly: 18, yearly: 14 },
    desc: "For growing teams who need more power.",
    features: ["Up to 25 members", "Unlimited projects", "AI insights & reports", "50 GB storage", "Priority support", "Custom workflows", "100+ integrations"],
    cta: "Start 14-day trial",
    highlight: true,
    badge: "Most popular",
    ctaStyle: "bg-primary hover:bg-primary-2 text-white shadow-glow-primary transition-all duration-300",
  },
  {
    name: "Enterprise",
    price: { monthly: 49, yearly: 39 },
    desc: "For large teams with advanced needs.",
    features: ["Unlimited members", "Unlimited projects", "Advanced AI analytics", "1 TB storage", "Dedicated support", "SSO & SAML", "Custom contracts", "SLA guarantee"],
    cta: "Contact sales",
    highlight: false,
    ctaStyle: "border border-border-2 text-text hover:border-secondary/50 hover:text-secondary transition-all duration-300",
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const ref = useReveal(0.05);

  return (
    <section id="pricing" ref={ref} className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-secondary/20 bg-secondary/8 mb-5">
            <span className="font-mono text-xs text-secondary">Transparent pricing</span>
          </div>
          <h2 className="reveal font-display font-black text-4xl md:text-5xl text-text leading-tight mb-4">
            Start free. Scale when <span className="text-gradient-primary">you're ready.</span>
          </h2>
          <p className="reveal font-body text-lg text-text-2 max-w-xl mx-auto mb-8">
            No hidden fees. No surprise invoices. Cancel anytime.
          </p>

          {/* Toggle */}
          <div className="reveal inline-flex items-center gap-4 bg-card border border-border rounded-full p-1.5">
            <button onClick={() => setYearly(false)}
              className={`px-5 py-2 rounded-full font-body text-sm font-medium transition-all duration-300 ${!yearly ? "bg-primary text-white shadow-glow-primary" : "text-text-2 hover:text-text"}`}>
              Monthly
            </button>
            <button onClick={() => setYearly(true)}
              className={`px-5 py-2 rounded-full font-body text-sm font-medium transition-all duration-300 ${yearly ? "bg-primary text-white shadow-glow-primary" : "text-text-2 hover:text-text"}`}>
              Yearly <span className="ml-1.5 text-xs text-secondary font-mono">-20%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-center">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`reveal relative rounded-2xl p-7 transition-all duration-400 ${
                plan.highlight
                  ? "glow-border shadow-glow-primary scale-105 bg-card"
                  : "bg-card border border-border hover:border-border-2"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-white font-mono text-xs shadow-glow-primary whitespace-nowrap">
                  {plan.badge}
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-display font-bold text-xl text-text mb-1">{plan.name}</h3>
                <p className="font-body text-sm text-text-2 mb-4">{plan.desc}</p>
                <div className="flex items-end gap-1">
                  <span className="font-display font-black text-5xl text-text">
                    ${yearly ? plan.price.yearly : plan.price.monthly}
                  </span>
                  <span className="font-body text-sm text-muted mb-2">/mo</span>
                </div>
                {yearly && plan.price.monthly > 0 && (
                  <p className="font-mono text-xs text-secondary mt-1">Save ${(plan.price.monthly - plan.price.yearly) * 12}/yr</p>
                )}
              </div>

              <a href="#" className={`block w-full text-center py-3 rounded-xl font-body font-medium text-sm mb-7 ${plan.ctaStyle}`}>
                {plan.cta}
              </a>

              <ul className="space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 font-body text-sm text-text-2">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="7" fill={plan.highlight ? "rgba(91,110,245,0.2)" : "rgba(255,255,255,0.06)"} />
                      <path d="M5 8l2 2 4-4" stroke={plan.highlight ? "#7B8CF7" : "#5C5F8A"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="reveal text-center font-mono text-xs text-muted mt-10">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
