import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "#f8fafc",
        foreground: "#111827",
        primary: "#2563eb",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};

export default config;

