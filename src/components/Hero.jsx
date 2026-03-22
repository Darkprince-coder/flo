import React, { useEffect, useRef } from "react";

function MockupCard({ title, tag, tagColor, progress, avatar, delay }) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 shadow-xl" style={{ animationDelay: delay }}>
      <div className="flex items-center justify-between mb-3">
        <span className="font-body text-xs text-text-2">{title}</span>
        <span className={`font-mono text-xs px-2 py-0.5 rounded-full ${tagColor}`}>{tag}</span>
      </div>
      <div className="h-1.5 bg-border rounded-full overflow-hidden mb-3">
        <div className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000" style={{ width: progress }} />
      </div>
      <div className="flex items-center justify-between">
        <div className="flex -space-x-1.5">
          {avatar.map((c, i) => (
            <div key={i} className="w-5 h-5 rounded-full border border-card flex items-center justify-center text-[8px] font-bold" style={{ background: c.bg, color: c.text }}>{c.letter}</div>
          ))}
        </div>
        <span className="font-mono text-xs text-muted">{progress}</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll(".h-in");
    els?.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(32px)";
      setTimeout(() => {
        el.style.transition = "opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 150 + i * 120);
    });
  }, []);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/8 via-transparent to-transparent" style={{ backgroundPosition: "60% 40%" }} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(91,110,245,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(91,110,245,0.04)_1px,transparent_1px)] bg-[size:72px_72px] pointer-events-none" />
      {/* Glow orbs */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/6 rounded-full blur-[100px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none animate-pulse-slow" style={{ animationDelay: "2s" }} />

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left — copy */}
          <div>
            {/* Badge */}
            <div className="h-in inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
              <span className="font-mono text-xs text-primary-2">Now in public beta — free to start</span>
            </div>

            <h1 className="h-in font-display font-black text-5xl md:text-6xl lg:text-5xl xl:text-6xl leading-[1.05] tracking-tight mb-6">
              The project tool that{" "}
              <span className="text-gradient-primary">thinks like</span>
              <br />your team.
            </h1>

            <p className="h-in font-body text-lg text-text-2 leading-relaxed mb-8 max-w-lg">
              Flo connects tasks, people, and deadlines into a single intelligent workspace. Less chaos. More done.
            </p>

            <div className="h-in flex flex-wrap gap-3 mb-10">
              <a href="#pricing" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary hover:bg-primary-2 text-white font-body font-medium transition-all duration-300 shadow-glow-primary hover:scale-105">
                Start for free
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
              <a href="#how-it-works" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-border-2 text-text-2 hover:text-text hover:border-primary/40 font-body font-medium transition-all duration-300">
                See how it works
              </a>
            </div>

            {/* Social proof row */}
            <div className="h-in flex items-center gap-4 flex-wrap">
              <div className="flex -space-x-2">
                {[
                  { bg: "#5B6EF5", l: "A" }, { bg: "#00D4AA", l: "K" },
                  { bg: "#F5A623", l: "M" }, { bg: "#F55B6E", l: "T" }, { bg: "#7B8CF7", l: "J" },
                ].map((a, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-bg flex items-center justify-center text-xs font-bold text-white" style={{ background: a.bg }}>{a.l}</div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#F5A623"><path d="M6 1l1.3 3.9H11L8.1 7.1l1 3.9L6 9l-3.1 2 1-3.9L1 4.9h3.7z"/></svg>
                  ))}
                </div>
                <p className="font-body text-xs text-muted">Loved by <strong className="text-text-2">4,200+</strong> teams worldwide</p>
              </div>
            </div>
          </div>

          {/* Right — product mockup */}
          <div className="h-in relative hidden lg:block">
            {/* Main dashboard card */}
            <div className="relative glow-border rounded-2xl p-5 animate-float shadow-glow-primary bg-card">
              {/* Top bar */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-primary flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M3 8h4M3 5h7M3 11h5" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
                  </div>
                  <span className="font-display font-bold text-sm text-text">flo.</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-danger" />
                  <div className="w-2 h-2 rounded-full bg-amber" />
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                </div>
              </div>

              {/* Header */}
              <div className="mb-4">
                <p className="font-mono text-xs text-muted mb-1">Q1 2025 · Sprint 4</p>
                <h3 className="font-display font-bold text-lg text-text">Website Redesign</h3>
              </div>

              {/* Progress */}
              <div className="mb-5">
                <div className="flex justify-between mb-2">
                  <span className="font-body text-xs text-text-2">Overall Progress</span>
                  <span className="font-mono text-xs text-secondary">72%</span>
                </div>
                <div className="h-2 bg-border rounded-full overflow-hidden">
                  <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-primary to-secondary" />
                </div>
              </div>

              {/* Task cards */}
              <div className="space-y-3">
                <MockupCard title="Design system setup" tag="Done" tagColor="bg-secondary/15 text-secondary" progress="100%" delay="0ms"
                  avatar={[{ bg:"#5B6EF5", text:"#fff", letter:"A" }, { bg:"#00D4AA", text:"#fff", letter:"K" }]} />
                <MockupCard title="Component library" tag="In progress" tagColor="bg-primary/15 text-primary-2" progress="65%" delay="100ms"
                  avatar={[{ bg:"#F5A623", text:"#fff", letter:"M" }, { bg:"#F55B6E", text:"#fff", letter:"T" }]} />
                <MockupCard title="Copywriting & SEO" tag="Review" tagColor="bg-amber/15 text-amber" progress="40%" delay="200ms"
                  avatar={[{ bg:"#7B8CF7", text:"#fff", letter:"J" }]} />
              </div>
            </div>

            {/* Floating notification */}
            <div className="absolute -top-4 -right-4 bg-surface border border-border rounded-xl px-4 py-3 flex items-center gap-3 shadow-xl animate-float" style={{ animationDelay: "1s" }}>
              <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary text-base">✓</div>
              <div>
                <p className="font-body text-xs text-text font-medium">Task completed</p>
                <p className="font-mono text-xs text-muted">2 seconds ago</p>
              </div>
            </div>

            {/* Floating stat pill */}
            <div className="absolute -bottom-4 -left-4 bg-surface border border-border rounded-xl px-4 py-3 shadow-xl animate-float" style={{ animationDelay: "2s" }}>
              <p className="font-mono text-xs text-muted mb-1">Team velocity</p>
              <p className="font-display font-bold text-xl text-text">↑ <span className="text-secondary">34%</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
