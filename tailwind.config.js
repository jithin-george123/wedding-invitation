/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        c0: "#4C5A44",
        c1: "#829274",
        c2: "#3A4034",
        c3: "#7B8271",
        c4: "#F5F2EB",
        c5: "#F1EEE5",
        c6: "#F6F4ED",
        c7: "#414A39",
        c8: "#D5D7C6",
        c9: "#A3894F",
        c10: "#98A18B",
        kayal: {
          bg: "#F5F2EB",
          "bg-alt": "#F1EEE5",
          primary: "#3A4034",
          secondary: "#7B8271",
          muted: "#829274",
          teal: "#4C5A44",
          "teal-accent": "#829274",
          "teal-light": "#98A18B",
          gold: "#A3894F",
          "gold-light": "#EBD6A7",
          border: "#D5D7C6",
          "border-light": "rgba(213, 215, 198, 0.6)",
        }
      },
      fontFamily: {
        display: ['Cinzel', 'Forum', 'Georgia', 'serif'],
        body: ['Jost', 'system-ui', 'sans-serif'],
        serif: ['Cinzel', 'Forum', '"Cormorant Garamond"', 'Georgia', 'serif'],
        malayalam: ['"Noto Serif Malayalam"', 'serif'],
        sans: ['Jost', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
