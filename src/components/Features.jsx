import React from "react";
import useReveal from "../useReveal";

const features = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
      </svg>
    ),
    color: "text-primary bg-primary/10 border-primary/20",
    title: "Smart task management",
    desc: "Create, assign, and prioritize tasks in seconds. Flo's AI suggests deadlines based on your team's workload so nothing slips through the cracks.",
    stat: "3× faster task creation",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    color: "text-secondary bg-secondary/10 border-secondary/20",
    title: "Real-time timelines",
    desc: "Drag-and-drop Gantt charts that update live across your whole team. Spot bottlenecks before they become blockers and reschedule with a single click.",
    stat: "40% fewer missed deadlines",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    color: "text-amber bg-amber/10 border-amber/20",
    title: "Team collaboration hub",
    desc: "Comment on tasks, share files, and run async standups all in one place. No more digging through Slack threads to find what was decided.",
    stat: "60% less time in meetings",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    color: "text-danger bg-danger/10 border-danger/20",
    title: "AI-powered insights",
    desc: "Flo learns your team's patterns and surfaces risks early. Know which projects are at risk of slipping before the deadline arrives not after.",
    stat: "Predict delays 2 weeks early",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
      </svg>
    ),
    color: "text-primary-2 bg-primary/10 border-primary/20",
    title: "100+ integrations",
    desc: "Connect Flo to the tools you already use Slack, GitHub, Figma, Notion, Google Drive, and more. One workspace to rule them all.",
    stat: "Setup in under 5 minutes",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    color: "text-secondary bg-secondary/10 border-secondary/20",
    title: "Enterprise-grade security",
    desc: "SOC 2 Type II certified, end-to-end encryption, SSO, and granular permission controls. Your data stays yours always.",
    stat: "99.99% uptime SLA",
  },
];

export default function Features() {
  const ref = useReveal(0.05);

  return (
    <section id="features" ref={ref} className="py-28 relative">
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent pointer-events-none" style={{ backgroundPosition: "50% 0%" }} />

      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/8 mb-5">
            <span className="font-mono text-xs text-primary-2">Everything you need</span>
          </div>
          <h2 className="reveal font-display font-black text-4xl md:text-5xl text-text leading-tight mb-4">
            Built for teams who <span className="text-gradient-primary">actually ship.</span>
          </h2>
          <p className="reveal font-body text-lg text-text-2 max-w-xl mx-auto leading-relaxed">
            Every feature in Flo was designed around one question: does this help teams move faster without burning out?
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="reveal group bg-card border border-border rounded-2xl p-6 hover:border-border-2 hover:shadow-card-hover transition-all duration-400 cursor-default"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {/* Icon */}
              <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-5 ${f.color} group-hover:scale-110 transition-transform duration-300`}>
                {f.icon}
              </div>
              <h3 className="font-display font-bold text-lg text-text mb-2 group-hover:text-gradient-primary transition-all duration-300">{f.title}</h3>
              <p className="font-body text-sm text-text-2 leading-relaxed mb-5">{f.desc}</p>
              {/* Stat pill */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-border">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                <span className="font-mono text-xs text-text-2">{f.stat}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
