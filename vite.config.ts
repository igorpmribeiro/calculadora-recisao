import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { SITE } from "./src/site";
import { ANO_FINAL_TABELAS } from "./src/utils/tabelas";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      // Título, metatags, sitemap e robots acompanham src/site.ts e o ano das tabelas
      name: "dados-do-site",
      transformIndexHtml: (html) =>
        html
          .replaceAll("{{ANO}}", String(ANO_FINAL_TABELAS))
          .replaceAll("{{NOME}}", SITE.nome)
          .replaceAll("{{URL}}", SITE.url),
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`,
        });
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${SITE.url}/</loc>\n  </url>\n</urlset>\n`,
        });
      },
    },
  ],
});
