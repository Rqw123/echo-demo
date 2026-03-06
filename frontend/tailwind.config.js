/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        echo: {
          orange: '#FF7B54', // 珊瑚暖橘（代表真人）
          blue: '#8A2BE2', // 极光冷蓝紫（代表AI）
          light: '#F8F9FA'
        }
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(31, 38, 135, 0.05)',
      }
    },
  },
  plugins: [],
}
