import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        border: "hsl(var(--border))",
        ring: "hsl(var(--ring))",
        parchment: {
          DEFAULT: "hsl(var(--parchment))",
          light: "hsl(var(--parchment-light))",
        },
        ink: {
          DEFAULT: "hsl(var(--charcoal))",
          muted: "hsl(var(--ink-muted))",
        },
        charcoal: "hsl(var(--charcoal))",
        gold: "hsl(var(--gold))",
        "cyan-glow": "hsl(var(--cyan-glow))",
      },
      fontFamily: {
        sans: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
        serif: ["var(--font-playfair-display)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "book-open": {
          from: { opacity: "0", transform: "perspective(1400px) rotateX(4deg) scale(0.96)" },
          to: { opacity: "1", transform: "none" },
        },
        "flip-next": {
          from: { opacity: "0", transform: "perspective(1400px) rotateY(-14deg)", transformOrigin: "left center" },
          to: { opacity: "1", transform: "none", transformOrigin: "left center" },
        },
        "flip-prev": {
          from: { opacity: "0", transform: "perspective(1400px) rotateY(14deg)", transformOrigin: "right center" },
          to: { opacity: "1", transform: "none", transformOrigin: "right center" },
        },
        "shelve-next": {
          from: { opacity: "1", transform: "none" },
          to: { opacity: "0", transform: "perspective(1400px) translate(-12%, 6%) rotateY(18deg) scale(0.86)" },
        },
        "shelve-prev": {
          from: { opacity: "1", transform: "none" },
          to: { opacity: "0", transform: "perspective(1400px) translate(12%, 6%) rotateY(-18deg) scale(0.86)" },
        },
        "grab-next": {
          "0%": { opacity: "0", transform: "perspective(1400px) translate(14%, 8%) rotateY(-20deg) scale(0.86)" },
          "60%": { opacity: "1" },
          "100%": { opacity: "1", transform: "none" },
        },
        "grab-prev": {
          "0%": { opacity: "0", transform: "perspective(1400px) translate(-14%, 8%) rotateY(20deg) scale(0.86)" },
          "60%": { opacity: "1" },
          "100%": { opacity: "1", transform: "none" },
        },
        "book-close": {
          from: { opacity: "1", transform: "none" },
          to: { opacity: "0", transform: "scale(0.97)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "book-open": "book-open 0.5s cubic-bezier(0.22, 1, 0.36, 1) both",
        "flip-next": "flip-next 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
        "flip-prev": "flip-prev 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
        "book-close": "book-close 0.22s ease-in both",
        "shelve-next": "shelve-next 0.32s cubic-bezier(0.55, 0, 0.75, 0.2) both",
        "shelve-prev": "shelve-prev 0.32s cubic-bezier(0.55, 0, 0.75, 0.2) both",
        "grab-next": "grab-next 0.55s cubic-bezier(0.22, 1, 0.36, 1) both",
        "grab-prev": "grab-prev 0.55s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.3s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
