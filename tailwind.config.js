/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // Inter is loaded from index.html; system fonts remain as a fallback while it downloads
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      keyframes: {
        // Hard on/off steps (not a fade) so the caret looks like a real terminal cursor
        blink: { "0%, 49%": { opacity: "1" }, "50%, 100%": { opacity: "0" } },
        // Entry animation for sections and cards; paired with animation-delay for a staggered reveal
        "fade-up": { from: { opacity: "0", transform: "translateY(16px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        // Gentle vertical bob for the Fluidkey logo
        float: { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
        // Light band sweeping across the CTA button
        shimmer: { "0%": { transform: "translateX(-120%)" }, "100%": { transform: "translateX(220%)" } },
        // Slow drift of the aurora blobs behind the hero
        drift: { "0%, 100%": { transform: "translate(0, 0) scale(1)" }, "50%": { transform: "translate(30px, 20px) scale(1.08)" } },
        // Expanding ring that pulses out of the logo to signal "live / current"
        "ping-slow": { "0%": { transform: "scale(1)", opacity: "0.5" }, "100%": { transform: "scale(1.6)", opacity: "0" } },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        "fade-up": "fade-up 0.7s ease-out both",
        float: "float 5s ease-in-out infinite",
        shimmer: "shimmer 2.8s ease-in-out infinite",
        drift: "drift 14s ease-in-out infinite",
        "ping-slow": "ping-slow 3s ease-out infinite",
      },
    },
  },
  plugins: [],
}
