import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { ANO_FINAL_TABELAS } from "./src/utils/tabelas";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      // Título e descrição acompanham o ano das tabelas
      name: "ano-das-tabelas",
      transformIndexHtml: (html) => html.replaceAll("{{ANO}}", String(ANO_FINAL_TABELAS)),
    },
  ],
});
