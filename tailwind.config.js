/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Cabinet Grotesk'", "'Satoshi'", "sans-serif"],
        body: ["'Satoshi'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        bg:       "#04050A",
        surface:  "#0C0D14",
        card:     "#11121C",
        border:   "#1E2035",
        "border-2":"#2A2D4A",
        text:     "#F0F0FF",
        "text-2": "#A8AACF",
        muted:    "#5C5F8A",
        primary:  "#5B6EF5",
        "primary-2": "#7B8CF7",
        "primary-glow": "#5B6EF520",
        secondary:"#00D4AA",
        amber:    "#F5A623",
        danger:   "#F55B6E",
      },
      animation: {
        "fade-up":    "fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        "fade-in":    "fadeIn 0.6s ease forwards",
        marquee:      "marquee 22s linear infinite",
        float:        "float 5s ease-in-out infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
        "spin-slow":  "spin 18s linear infinite",
        shimmer:      "shimmer 2.5s linear infinite",
        blink:        "blink 1.2s step-end infinite",
      },
      keyframes: {
        fadeUp:  { "0%": { opacity:0, transform:"translateY(28px)" }, "100%": { opacity:1, transform:"translateY(0)" } },
        fadeIn:  { "0%": { opacity:0 }, "100%": { opacity:1 } },
        marquee: { "0%": { transform:"translateX(0)" }, "100%": { transform:"translateX(-50%)" } },
        float:   { "0%,100%": { transform:"translateY(0)" }, "50%": { transform:"translateY(-12px)" } },
        shimmer: { "0%": { backgroundPosition:"200% center" }, "100%": { backgroundPosition:"-200% center" } },
        blink:   { "0%,100%": { opacity:1 }, "50%": { opacity:0 } },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "shimmer-gradient": "linear-gradient(90deg, transparent 0%, rgba(91,110,245,0.15) 50%, transparent 100%)",
      },
      boxShadow: {
        "glow-primary": "0 0 30px rgba(91,110,245,0.25), 0 0 80px rgba(91,110,245,0.08)",
        "glow-secondary": "0 0 30px rgba(0,212,170,0.2)",
        "card-hover": "0 8px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(91,110,245,0.15)",
      },
    },
  },
  plugins: [],
};
