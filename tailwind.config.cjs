/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 🎨 Dark Mode Base Colors
        darkBg: "#0f172a",        // Deep navy background
        darkCard: "#1e293b",      // Slightly lighter for cards
        lightText: "#f8fafc",     // Soft white text
        borderDark: "#334155",    // Subtle border
        
        // 💜 Accent Gradient Colors
        accentStart: "#8b5cf6",   // Purple
        accentEnd: "#6366f1",     // Indigo
        accentHover: "#7c3aed",   // Hover accent
        
        // (Optional Legacy Support)
        "accent-purple": "#8b5cf6",
        "accent-purple-dark": "#7c3aed",
      },

      fontFamily: {
        sans: ["Inter", "sans-serif"],
        rubik: ["Rubik", "sans-serif"],
      },
    },
  },
  plugins: [],
};
