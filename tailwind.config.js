/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        santom: {
          light: '#EAF8F8', // Primario claro
          accent: '#43C7C6', // Acento principal turquesa SANTOM
          blue: '#1D5FA8', // Acento secundario azul corporativo
          dark: '#0F172A', // Texto oscuro principal
          secondaryText: '#39556E', // Texto secundario
          border: 'rgba(29,95,168,0.12)', // Bordes suaves
          glow: 'rgba(67,199,198,0.18)', // Glow turquesa muy sutil
          darker: '#0a0f1c', // Background of final CTA/footer
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Lora', 'serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(29,95,168,0.08)',
        'glow': '0 0 20px rgba(67,199,198,0.18)',
      },
      borderRadius: {
        '2xl': '2rem',
        '3xl': '3rem',
      }
    },
  },
  plugins: [],
}
