/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#05060a",
        "bg-elev": "#0c0f18",
        "bg-elev2": "#171b28",
        border: "rgba(255,255,255,0.08)",
        "border-bright": "rgba(255,255,255,0.18)",
        ink: "#eef1f6",
        "ink-dim": "#8791a8",
        "ink-dimmer": "#525a70",
        teal: "#2dd4bf",
        pink: "#f0508a",
        amber: "#f2b84b",
        cyan: "#38bdf8",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        body: ["Inter", "sans-serif"],
      },
      backdropBlur: { xs: "2px" },
    },
  },
  plugins: [],
};
