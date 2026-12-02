import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: { 50: "#eef6ff", 100: "#d9eaff", 500: "#0a7a5c", 600: "#08684f", 700: "#06543f" },
        accent: "#f59e0b"
      }
    }
  },
  plugins: []
};
export default config;
