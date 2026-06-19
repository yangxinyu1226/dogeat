/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: { center: true },
    extend: {
      colors: {
        site: {
          bg:    "#050508",
          surf:  "#0c0c12",
          card:  "#14141c",
          line:  "#1e1e2a",
          dim:   "#2a2a38",
          text:  "#ececee",
          mute:  "#88889a",
          faint: "#5c5c6e",
          blue:  "#3b82f6",
          green: "#22c55e",
          rose:  "#f43f5e",
          amber: "#f59e0b",
          purp:  "#a855f7",
          brown: "#b8855c",
          sky:   "#38bdf8",
        },
      },
      fontFamily: {
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ['"JetBrains Mono"', '"SF Mono"', "monospace"],
      },
      fontSize: {
        hero:  ["clamp(42px, 7vw, 72px)", { lineHeight: "1.08", letterSpacing: "-0.025em", fontWeight: "600" }],
        h2:    ["clamp(22px, 3vw, 32px)", { lineHeight: "1.18", letterSpacing: "-0.015em", fontWeight: "600" }],
        h3:    ["18px", { lineHeight: "1.25", letterSpacing: "-0.008em", fontWeight: "600" }],
        body:  ["15px", { lineHeight: "1.6", letterSpacing: "-0.003em" }],
        sm:    ["13px", { lineHeight: "1.5", letterSpacing: "-0.001em" }],
        xs:    ["11px", { lineHeight: "1.4", letterSpacing: "0.01em" }],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out both",
        "rise":     "rise 0.6s ease-out both",
        "pop":      "pop 0.25s ease-out both",
      },
      keyframes: {
        fadeIn:  { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        rise:    { "0%": { opacity: "0", transform: "translateY(28px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        pop:     { "0%": { opacity: "0", transform: "scale(0.94)" }, "100%": { opacity: "1", transform: "scale(1)" } },
      },
      boxShadow: {
        card:  "0 1px 0 0 rgba(255,255,255,0.04), 0 4px 24px rgba(0,0,0,0.3)",
        pop:   "0 0 0 1px rgba(255,255,255,0.06), 0 16px 48px rgba(0,0,0,0.4)",
        glow:  "0 0 20px rgba(59,130,246,0.25)",
        inner: "inset 0 1px 0 rgba(255,255,255,0.04)",
      },
      borderRadius: {
        card: "14px",
        btn:  "10px",
        pill: "999px",
      },
    },
  },
  plugins: [],
};
