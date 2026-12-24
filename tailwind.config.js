/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      branco: "#ffffff",
      sinal: { DEFAULT: "#ffc629", claro: "#ffe08a" },
      petroleo: { DEFAULT: "#0a3b3a", fundo: "#062b2a", medio: "#3d5b59", claro: "#c9dedb" },
      fundo: "#eef5f3",
      linha: "#b5cbc8",
      borda: "#5b7b78",
      erro: "#a8201a",
    },
    fontFamily: {
      sans: ['"Overpass Variable"', "Overpass Reserva", "Arial", "sans-serif"],
    },
    extend: {
      borderRadius: { placa: "14px", campo: "8px" },
      maxWidth: { pagina: "72rem", leitura: "68ch" },
    },
  },
  plugins: [],
};
