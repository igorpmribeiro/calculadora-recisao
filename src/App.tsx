import { FormEvent, useEffect, useRef, useState } from "react";
import { Escritorio } from "./components/Escritorio";
import { Extrato } from "./components/Extrato";
import { Formulario } from "./components/Formulario";
import { ComoCalcula, Direitos, Duvidas, Tabelas } from "./components/Guia";
import { Cabecalho, Rodape } from "./components/Moldura";
import { PlacaResultado } from "./components/PlacaResultado";
import { CampoObrigatorio, NOME_CAMPO, useRescisao } from "./hooks/useRescisao";
import { formatCurrency } from "./utils/format";
import { ANO_FINAL_TABELAS } from "./utils/tabelas";

const TELA_LARGA = "(min-width: 1024px)";

function App() {
  const rescisao = useRescisao();
  const { resultado, campos, erros, marcarTentativa, vazio, desfazer } = rescisao;
  const areaPlaca = useRef<HTMLDivElement>(null);
  const tituloPlaca = useRef<HTMLHeadingElement>(null);
  const tituloExtrato = useRef<HTMLHeadingElement>(null);
  const [placaAbaixo, setPlacaAbaixo] = useState(false);

  // No celular, a barra inferior mostra o valor até a placa entrar na tela
  useEffect(() => {
    if (!areaPlaca.current) return;
    const observador = new IntersectionObserver(([entrada]) =>
      setPlacaAbaixo(!entrada.isIntersecting && entrada.boundingClientRect.top > 0)
    );
    observador.observe(areaPlaca.current);
    return () => observador.disconnect();
  }, []);

  /** Leva à primeira pergunta em aberto ou, se não houver, à conta. */
  const avancar = () => {
    const [primeiroErro] = Object.keys(erros);
    if (primeiroErro) {
      const alvo =
        document.getElementById(primeiroErro) ??
        document.querySelector<HTMLElement>(`input[name="${primeiroErro}"]`);
      alvo?.focus({ preventScroll: true });
      (alvo?.closest("fieldset[role]") ?? alvo?.parentElement)?.scrollIntoView({ block: "start" });
      return;
    }
    tituloPlaca.current?.focus({ preventScroll: true });
    const destino = matchMedia(TELA_LARGA).matches ? tituloExtrato : areaPlaca;
    destino.current?.scrollIntoView({ block: "start" });
  };

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    marcarTentativa();
    avancar();
  };

  const [proximo] = Object.keys(erros) as CampoObrigatorio[];
  const progresso = proximo ? `Falta: ${NOME_CAMPO[proximo]}` : "";

  // Leitor de tela: espera a digitação parar antes de anunciar
  const recado = vazio
    ? desfazer
      ? "Respostas apagadas. Você pode desfazer."
      : ""
    : resultado
    ? `Estimativa: você recebe ${formatCurrency(resultado.totalLiquido)} da empresa. Saque do FGTS: ${
        resultado.totalFgtsSaque > 0 ? formatCurrency(resultado.totalFgtsSaque) : "não há"
      }.`
    : progresso;
  const [anuncio, setAnuncio] = useState("");
  useEffect(() => {
    const espera = setTimeout(() => setAnuncio(recado), 800);
    return () => clearTimeout(espera);
  }, [recado]);

  return (
    <>
      <Cabecalho />
      <main>
        <div className="bg-sinal">
          <div className="pagina pb-6 pt-2 sm:pb-12 sm:pt-8 lg:pb-14">
            <div className="lg:max-w-[calc(100%-26rem)]">
              <h1 className="text-[clamp(1.5rem,7.6vw,3.5rem)] font-black leading-none tracking-[-0.03em]">
                Calculadora de rescisão trabalhista {ANO_FINAL_TABELAS}
              </h1>
              <p className="mt-3 max-w-[46ch] text-lg leading-snug sm:text-xl sm:leading-snug">
                Veja quanto você deve receber, com a conta linha por linha.
              </p>
            </div>
          </div>
        </div>

        <div
          id="calculadora"
          className="pagina grid gap-x-16 gap-y-12 pt-6 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_22rem]"
        >
          <div className="nao-imprime">
            <Formulario rescisao={rescisao} aoEnviar={enviar} />
          </div>
          <div ref={areaPlaca} className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mt-44">
            <div className="lg:sticky lg:top-6">
              <PlacaResultado ref={tituloPlaca} rescisao={rescisao} />
            </div>
          </div>
          {resultado && (
            <div className="space-y-12">
              <Extrato ref={tituloExtrato} resultado={resultado} campos={campos} />
              <Escritorio id="ajuda-resultado" titulo="Ficou com dúvida sobre este valor?" />
            </div>
          )}
        </div>

        <div className="pagina nao-imprime mt-20 space-y-20 sm:mt-28 sm:space-y-28">
          <Direitos />
          <ComoCalcula />
          <Tabelas />
          <Duvidas />
          <Escritorio id="contato" titulo="Ainda tem dúvidas ou precisa de ajuda?" />
        </div>
      </main>
      <Rodape />
      <p role="status" className="sr-only">
        {anuncio}
      </p>

      {placaAbaixo && (
        <section
          aria-label="Resumo do valor"
          className="nao-imprime fixed inset-x-0 bottom-0 z-10 flex items-center justify-between gap-3 bg-petroleo px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 text-branco [--foco:#ffc629] lg:hidden"
        >
          <p className="leading-tight">
            {resultado ? (
              <>
                <span className="block text-base">Você recebe da empresa</span>
                <span className="text-2xl font-black tabular-nums text-sinal">
                  {formatCurrency(resultado.totalLiquido)}
                </span>
              </>
            ) : (
              <>
                <span className="block font-bold">Quanto você recebe</span>
                <span className="text-petroleo-claro">
                  {progresso}
                </span>
              </>
            )}
          </p>
          <button type="button" className="botao-sinal shrink-0" onClick={avancar}>
            {resultado ? "Ver conta" : "Próxima"}
          </button>
        </section>
      )}
    </>
  );
}

export default App;
