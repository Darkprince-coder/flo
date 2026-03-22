import React from "react";
import useReveal from "../useReveal";

const steps = [
  {
    number: "01",
    title: "Create your workspace",
    desc: "Sign up and set up your team workspace in under 2 minutes. Invite teammates, connect your tools, and you're ready to go.",
    color: "text-primary border-primary/30 bg-primary/10",
    lineColor: "from-primary/30",
  },
  {
    number: "02",
    title: "Import or build your projects",
    desc: "Start from scratch or import existing projects from Notion, Jira, Asana, or a spreadsheet. Flo maps everything automatically.",
    color: "text-secondary border-secondary/30 bg-secondary/10",
    lineColor: "from-secondary/30",
  },
  {
    number: "03",
    title: "Let the team flow",
    desc: "Assign tasks, set priorities, track progress in real time. Flo surfaces what needs attention so your team can stay focused on the work that matters.",
    color: "text-amber border-amber/30 bg-amber/10",
    lineColor: "from-amber/30",
  },
];

export default function HowItWorks() {
  const ref = useReveal(0.1);

  return (
    <section id="how-it-works" ref={ref} className="py-28 bg-surface border-y border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border-2 bg-card mb-5">
            <span className="font-mono text-xs text-text-2">Simple by design</span>
          </div>
          <h2 className="reveal font-display font-black text-4xl md:text-5xl text-text leading-tight mb-4">
            Up and running in <span className="text-gradient-primary">minutes, not months.</span>
          </h2>
          <p className="reveal font-body text-lg text-text-2 max-w-xl mx-auto">
            No complex onboarding. No six-week implementation. Flo is built to work on day one.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line — desktop only */}
          <div className="hidden md:block absolute top-10 left-1/6 right-1/6 h-px bg-gradient-to-r from-primary/20 via-secondary/20 to-amber/20 pointer-events-none" style={{ top: "2.5rem" }} />

          {steps.map((step, i) => (
            <div key={step.number} className="reveal flex flex-col items-center text-center" style={{ transitionDelay: `${i * 120}ms` }}>
              {/* Number bubble */}
              <div className={`w-20 h-20 rounded-2xl border-2 flex items-center justify-center font-display font-black text-3xl mb-6 ${step.color} relative z-10`}>
                {step.number}
              </div>
              <h3 className="font-display font-bold text-xl text-text mb-3">{step.title}</h3>
              <p className="font-body text-sm text-text-2 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Terminal window — visual detail */}
        <div className="reveal mt-16 max-w-xl mx-auto bg-card border border-border rounded-2xl overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-3 border-b border-border bg-surface">
            <div className="w-3 h-3 rounded-full bg-danger/60" />
            <div className="w-3 h-3 rounded-full bg-amber/60" />
            <div className="w-3 h-3 rounded-full bg-secondary/60" />
            <span className="ml-3 font-mono text-xs text-muted">flo — workspace setup</span>
          </div>
          <div className="p-5 font-mono text-sm space-y-2">
            <p className="text-muted">$ <span className="text-text">npx flo init my-team</span></p>
            <p className="text-secondary">✓ Workspace created</p>
            <p className="text-secondary">✓ 6 team members invited</p>
            <p className="text-secondary">✓ Slack integration connected</p>
            <p className="text-secondary">✓ 12 projects imported from Notion</p>
            <p className="text-primary-2">→ Ready. Open your workspace at app.flo.so <span className="animate-blink">▋</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
