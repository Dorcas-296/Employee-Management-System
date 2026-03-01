module.exports = {
  content: [
  "./src/**/*.{js,ts,jsx,tsx}",
  "./pages/**/*.{js,ts,jsx,tsx}",
  "./components/**/*.{js,ts,jsx,tsx}",
  "./public/**/*.html"
   ],
  darkMode: 'media', // You can set it to 'media' or 'class' if needed
  theme: {
    extend: {
      fontFamily: {
        "robot" : ["Roboto", 'sans-serif']
      }
    },
  },
  plugins: [],
};