import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF8F4",
        ink: "#141414",
        accent: "#B08D57",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: ["clamp(3rem,8vw,7.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "section-title": [
          "clamp(2rem,4vw,4rem)",
          { lineHeight: "1.1", letterSpacing: "-0.02em" },
        ],
      },
      spacing: {
        section: "clamp(5rem,12vw,12.5rem)",
        gutter: "clamp(1.5rem,3vw,3rem)",
      },
      maxWidth: {
        grid: "1440px",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
