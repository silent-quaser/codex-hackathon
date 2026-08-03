import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "rgba(148, 163, 184, 0.18)",
        surface: "#0f172a",
        ink: "#e5e7eb",
        muted: "#94a3b8",
        mint: "#5eead4",
        coral: "#fb7185",
        amber: "#fbbf24",
        violet: "#a78bfa"
      },
      boxShadow: {
        glow: "0 20px 80px rgba(15, 23, 42, 0.55)",
        card: "0 18px 50px rgba(2, 6, 23, 0.32)"
      }
    }
  },
  plugins: []
} satisfies Config;
