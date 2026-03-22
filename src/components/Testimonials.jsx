import React from "react";
import useReveal from "../useReveal";

const testimonials = [
  { name: "Amara Diallo", role: "Product Lead, Veritas", avatar: { bg: "#5B6EF5", l: "A" }, quote: "Flo replaced four different tools for us. Our sprint planning went from 2 hours to 20 minutes. I'm not exaggerating.", stars: 5 },
  { name: "Kenji Tanaka", role: "Engineering Manager, Orbit", avatar: { bg: "#00D4AA", l: "K" }, quote: "The AI deadline suggestions alone are worth the price. It knows our team's rhythm better than we do.", stars: 5 },
  { name: "Sofia Ramos", role: "Founder, Nuvo Studio", avatar: { bg: "#F5A623", l: "S" }, quote: "I was skeptical of yet another project tool. Two weeks in and I can't imagine going back. Our clients actually comment on how organized we seem now.", stars: 5 },
  { name: "Marcus Webb", role: "CTO, Strata", avatar: { bg: "#F55B6E", l: "M" }, quote: "Enterprise security that doesn't get in the way of actual work. The SSO setup took 10 minutes. That almost never happens.", stars: 5 },
  { name: "Priya Nair", role: "Design Director, Pulse", avatar: { bg: "#7B8CF7", l: "P" }, quote: "The Figma integration is seamless. Designers and devs finally speaking the same language inside one tool.", stars: 5 },
  { name: "Tom Okafor", role: "Operations Lead, Fenix", avatar: { bg: "#00D4AA", l: "T" }, quote: "We onboarded a 30-person team in a day. The import from Asana was flawless and the team adopted it without a single complaint.", stars: 5 },
];

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 12 12" fill="#F5A623"><path d="M6 1l1.3 3.9H11L8.1 7.1l1 3.9L6 9l-3.1 2 1-3.9L1 4.9h3.7z"/></svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useReveal(0.05);

  return (
    <section ref={ref} className="py-28 bg-surface border-y border-border overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber/20 bg-amber/8 mb-5">
            <span className="font-mono text-xs text-amber">Real teams, real results</span>
          </div>
          <h2 className="reveal font-display font-black text-4xl md:text-5xl text-text leading-tight mb-4">
            Don't take our word for it.
          </h2>
          <p className="reveal font-body text-lg text-text-2 max-w-xl mx-auto">
            Over 4,200 teams use Flo every day. Here's what some of them have to say.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="reveal group bg-card border border-border rounded-2xl p-6 hover:border-border-2 hover:shadow-card-hover transition-all duration-400"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <Stars count={t.stars} />
              <blockquote className="font-body text-sm text-text-2 leading-relaxed my-5">
                "{t.quote}"
              </blockquote>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-sm text-white shrink-0" style={{ background: t.avatar.bg }}>
                  {t.avatar.l}
                </div>
                <div>
                  <p className="font-display font-bold text-sm text-text">{t.name}</p>
                  <p className="font-mono text-xs text-muted">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
