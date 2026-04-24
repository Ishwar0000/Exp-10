/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f3f9ff",
          100: "#e8f3ff",
          500: "#1473e6",
          600: "#0f5fbf",
          700: "#0b4b98"
        },
        slateBlue: "#1f2a44"
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(15, 23, 42, 0.25)"
      }
    }
  },
  plugins: []
};
