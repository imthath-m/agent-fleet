/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./main.js", "./data/content.js", "./trial.html", "./trial.js"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--ink) / <alpha-value>)",
        body: "rgb(var(--body) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-alt": "rgb(var(--surface-alt) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-hover": "rgb(var(--accent-hover) / <alpha-value>)",
        "accent-soft": "rgb(var(--accent-soft) / <alpha-value>)",
        success: "rgb(var(--success) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        "panel-text": "rgb(var(--panel-text) / <alpha-value>)",
        // Per-blueprint hues (adapt cleanly between light and dark themes)
        triage: "rgb(var(--triage) / <alpha-value>)",
        "triage-soft": "rgb(var(--triage-soft) / <alpha-value>)",
        payable: "rgb(var(--payable) / <alpha-value>)",
        "payable-soft": "rgb(var(--payable-soft) / <alpha-value>)",
        prospect: "rgb(var(--prospect) / <alpha-value>)",
        "prospect-soft": "rgb(var(--prospect-soft) / <alpha-value>)",
        followthrough: "rgb(var(--followthrough) / <alpha-value>)",
        "followthrough-soft": "rgb(var(--followthrough-soft) / <alpha-value>)",
        redline: "rgb(var(--redline) / <alpha-value>)",
        "redline-soft": "rgb(var(--redline-soft) / <alpha-value>)",
        custom: "rgb(var(--custom) / <alpha-value>)",
        "custom-soft": "rgb(var(--custom-soft) / <alpha-value>)",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "-apple-system", "sans-serif"],
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      maxWidth: {
        "6xl": "72rem",
      },
    },
  },
  safelist: [
    "bg-triage", "bg-triage-soft", "text-triage", "border-triage", "hover:border-t-triage",
    "bg-payable", "bg-payable-soft", "text-payable", "border-payable", "hover:border-t-payable",
    "bg-prospect", "bg-prospect-soft", "text-prospect", "border-prospect", "hover:border-t-prospect",
    "bg-followthrough", "bg-followthrough-soft", "text-followthrough", "border-followthrough", "hover:border-t-followthrough",
    "bg-redline", "bg-redline-soft", "text-redline", "border-redline", "hover:border-t-redline",
    "bg-custom", "bg-custom-soft", "text-custom", "border-custom", "hover:border-t-custom",
  ],
  plugins: [],
};
