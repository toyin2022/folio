/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        canvas: "#0A0B0D",
        surface: "#111317",
        "surface-elevated": "#171A21",
        hairline: "#232730",
        "hairline-strong": "#353B48",
        ink: "#F4F5F7",
        "ink-secondary": "#9CA3AF",
        "ink-muted": "#6B7280",
        brass: "#D4B996",
        "brass-dim": "#A68E6E",
        status: "#22C55E",
        // Legacy aliases preserved for backward compatibility
        primary: "#0A0B0D",
        secondary: "#9CA3AF",
        tertiary: "#111317",
      },
      screens: {
        xs: "450px",
      },
      maxWidth: {
        editorial: "78rem",
      },
    },
  },
  plugins: [],
};
