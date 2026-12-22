/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // This tells Tailwind to scan your components
  ],
  theme: {
    extend: {
      colors: {
        "ip-dark": "#000000",
        "ip-light": "#f4f4f4",
        "ip-primary": "#149ddd",
      },
    },
  },
  plugins: [],
};
