/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js,ts,svelte}"
  ],
  theme: {
    extend: {
        fontSize: {
            'huge': '5rem',
        }
    },
  },
  plugins: [],
};
