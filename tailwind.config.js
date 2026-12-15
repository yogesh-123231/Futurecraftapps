/** Colors/fonts come from src/styles/tokens.css: the single source of design truth. */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "var(--color-ink)",
        teal: "var(--color-teal)",
        lime: "var(--color-lime)",
        lilac: "var(--color-lilac)",
        violet: "var(--color-violet)",
        coral: "var(--color-coral)",
        cream: "var(--color-cream)",
        muted: "var(--color-muted)",
      },
      fontFamily: {
        display: ["var(--font-anton)", "Anton", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      keyframes: {
        up: { from: { opacity: "0", transform: "translateY(40px)" }, to: { opacity: "1", transform: "none" } },
        fl: {
          "0%,100%": { transform: "translateX(-50%) translateY(0) rotate(-3deg)" },
          "50%": { transform: "translateX(-50%) translateY(-20px) rotate(-1deg)" },
        },
        bob: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-16px)" } },
        spin: { to: { transform: "rotate(360deg)" } },
        mq: { to: { transform: "translateX(-50%)" } },
        drift: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(50px,40px) scale(1.12)" },
        },
        scan: { from: { top: "10%" }, to: { top: "90%" } },
        pop: {
          "0%,8%": { opacity: "0", transform: "scale(.5)" },
          "22%,85%": { opacity: "1", transform: "scale(1)" },
          "100%": { opacity: "0", transform: "scale(.5)" },
        },
        row: {
          "0%,8%": { opacity: "0", transform: "translateX(-14px)" },
          "20%,88%": { opacity: "1", transform: "none" },
          "100%": { opacity: "0", transform: "translateX(-14px)" },
        },
      },
      animation: {
        up: "up .9s both",
        fl: "fl 6s ease-in-out infinite",
        bob: "bob 5s ease-in-out infinite",
        sparkle: "spin 9s linear infinite",
        mq: "mq 22s linear infinite",
        drift: "drift 14s ease-in-out infinite",
        scan: "scan 2.2s ease-in-out infinite alternate",
        pop: "pop 5s ease-in-out infinite",
        row: "row 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
