/** Grava o HTML pronto em dist/index.html, para buscadores e primeira pintura rápida. */
import { readdir, readFile, rm, writeFile } from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);
const servidor = new URL("../dist-ssr/", import.meta.url);

const { render, duvidas } = await import(new URL("entry-server.js", servidor).href);
let html = await readFile(new URL("index.html", dist), "utf8");

const trocar = (alvo, novo) => {
  if (!html.match(alvo)) throw new Error(`prerender: não encontrei ${alvo}`);
  html = html.replace(alvo, () => novo);
};

const arquivos = await readdir(new URL("assets/", dist));
const css = arquivos.find((a) => a.endsWith(".css"));
const fonte = arquivos.find((a) => a.endsWith(".woff2"));
const estilos = await readFile(new URL(`assets/${css}`, dist), "utf8");

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: duvidas.map(({ pergunta, resposta }) => ({
    "@type": "Question",
    name: pergunta,
    acceptedAnswer: { "@type": "Answer", text: resposta },
  })),
};

trocar(
  /<link rel="stylesheet"[^>]*>/,
  `<link rel="preload" href="/assets/${fonte}" as="font" type="font/woff2" crossorigin><style>${estilos}</style>`
);
trocar("</head>", `<script type="application/ld+json">${JSON.stringify(faq)}</script></head>`);
trocar('<div id="root"></div>', `<div id="root">${render()}</div>`);

await writeFile(new URL("index.html", dist), html);
await rm(servidor, { recursive: true });
console.log(`prerender: index.html com ${(html.length / 1024).toFixed(0)} KB`);
