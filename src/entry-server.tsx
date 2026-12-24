import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { DUVIDAS } from "./conteudo";

export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );

export const duvidas = DUVIDAS;
