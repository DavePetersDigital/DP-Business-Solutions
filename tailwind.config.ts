import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: "#6e0f39",
          mid: "#8c1548",
          soft: "#a0244f",
          pale: "#fdf0f4",
        },
        steel: {
          DEFAULT: "#8aafd4",
          dark: "#5e8fbf",
          pale: "#edf4fb",
        },
        ink: {
          DEFAULT: "#1a1a2e",
          mid: "#232a3d",
        },
        body: "#484860",
        muted: "#7878a0",
        border: "#e2e4ec",
        off: "#f7f8fa",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        accent: ["var(--font-accent)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
}

export default config
