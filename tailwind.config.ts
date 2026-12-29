import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#E6E7E2",
        chalk: "#F6F7F3",
        ink: "#0C0E0D",
        coal: "#161918",
        steel: "#4E534D",
        fog: "#A2A89F",
        optic: "#D6F53A",
      },
      fontFamily: { sans: ["var(--font-archivo)", "Arial", "sans-serif"] },
      maxWidth: { page: "96rem" },
      transitionTimingFunction: { out: "cubic-bezier(.16,1,.3,1)" },
    },
  },
  future: { hoverOnlyWhenSupported: true },
  plugins: [],
};

export default config;
