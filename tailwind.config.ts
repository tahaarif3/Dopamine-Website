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
        cyber: {
          pink: "#ff007f",
          purple: "#9d4edd",
          cyan: "#00f0ff",
          green: "#39ff14",
          gold: "#ffd700",
          plum: "#2d1a3c",
          slate: "#13101c",
          jade: "#00ffa3",
        },
      },
      boxShadow: {
        "neon-pink": "0 0 5px #ff007f, 0 0 20px #ff007f, 0 0 40px #ff007f",
        "neon-cyan": "0 0 5px #00f0ff, 0 0 20px #00f0ff, 0 0 40px #00f0ff",
        "neon-green": "0 0 5px #39ff14, 0 0 20px #39ff14, 0 0 40px #39ff14",
        "neon-purple": "0 0 5px #9d4edd, 0 0 20px #9d4edd, 0 0 40px #9d4edd",
        "neon-gold": "0 0 5px #ffd700, 0 0 20px #ffd700, 0 0 40px #ffd700",
        "neon-jade": "0 0 5px #00ffa3, 0 0 20px #00ffa3, 0 0 40px #00ffa3",
        "inset-neon-pink": "inset 0 0 10px #ff007f, inset 0 0 20px rgba(255, 0, 127, 0.5)",
        "inset-neon-cyan": "inset 0 0 10px #00f0ff, inset 0 0 20px rgba(0, 240, 255, 0.5)",
      },
      fontFamily: {
        traditional: ["var(--font-east-sea)", "serif"],
        display: ["var(--font-black-han)", "sans-serif"],
        digital: ["var(--font-orbit)", "monospace"],
      },
      animation: {
        "pulse-neon-pink": "pulse-neon-pink 2s infinite alternate",
        "pulse-neon-cyan": "pulse-neon-cyan 2s infinite alternate",
        "pulse-neon-gold": "pulse-neon-gold 2s infinite alternate",
        "marquee-score": "marquee-score 1s infinite alternate",
        "float-orb": "float-orb 4s ease-in-out infinite",
        "dancheong-shift": "dancheong-shift 10s linear infinite",
      },
      keyframes: {
        "pulse-neon-pink": {
          "0%": { boxShadow: "0 0 5px #ff007f, 0 0 15px rgba(255, 0, 127, 0.6)" },
          "100%": { boxShadow: "0 0 10px #ff007f, 0 0 30px #ff007f, 0 0 50px #ff007f" },
        },
        "pulse-neon-cyan": {
          "0%": { boxShadow: "0 0 5px #00f0ff, 0 0 15px rgba(0, 240, 255, 0.6)" },
          "100%": { boxShadow: "0 0 10px #00f0ff, 0 0 30px #00f0ff, 0 0 50px #00f0ff" },
        },
        "pulse-neon-gold": {
          "0%": { boxShadow: "0 0 5px #ffd700, 0 0 15px rgba(255, 215, 0, 0.6)" },
          "100%": { boxShadow: "0 0 10px #ffd700, 0 0 30px #ffd700, 0 0 50px #ffd700" },
        },
        "marquee-score": {
          "0%": { textShadow: "0 0 5px #ff007f, 0 0 10px #ff007f" },
          "100%": { textShadow: "0 0 15px #00f0ff, 0 0 30px #00f0ff, 0 0 45px #00f0ff" },
        },
        "float-orb": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-15px) rotate(3deg)" },
        },
        "dancheong-shift": {
          "0%": { backgroundPosition: "0% 0%" },
          "100%": { backgroundPosition: "0% 100%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
