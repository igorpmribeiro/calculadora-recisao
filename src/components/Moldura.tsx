import { ESCRITORIO } from "../conteudo";
import { SITE } from "../site";

/** A classe diz a partir de que tela o link cabe no cabeçalho. */
const LINKS = [
  ["#direitos", "Seus direitos", "hidden md:block"],
  ["#calculo", "Como se calcula", "hidden md:block"],
  ["#tabelas", "Tabelas", "hidden md:block"],
  ["#duvidas", "Dúvidas", "hidden sm:block"],
  ["#contato", "Contato", ""],
];

export function Cabecalho() {
  return (
    <header className="nao-imprime bg-sinal">
      <a
        href="#calculadora"
        className="absolute left-4 top-2 z-20 -translate-y-20 rounded-campo bg-petroleo px-4 py-3 font-bold text-branco focus:translate-y-0"
      >
        Ir para a calculadora
      </a>
      <div className="pagina flex min-h-[4.5rem] items-center justify-between gap-4">
        <a href="/" className="flex min-h-[2.75rem] shrink-0 items-center">
          <img src="/logo.svg" alt={SITE.nome} width="145" height="52" />
        </a>
        <nav aria-label="Seções">
          <ul className="flex gap-6 font-bold">
            {LINKS.map(([href, nome, visivel]) => (
              <li key={href} className={visivel}>
                <a href={href} className="flex min-h-[2.75rem] items-center hover:underline">
                  {nome}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function Rodape() {
  return (
    <footer className="nao-imprime mt-20 bg-petroleo-fundo py-14 text-petroleo-claro [--foco:#ffc629] sm:mt-28">
      <div className="pagina mb-10">
        <img src="/logo-negativa.svg" alt={SITE.nome} width="167" height="60" loading="lazy" />
      </div>
      <div className="pagina grid gap-10 md:grid-cols-3">
        <section aria-labelledby="sobre">
          <h2 id="sobre" className="text-xl text-branco">Sobre</h2>
          <p className="mt-3">
            A {SITE.nome} estima o valor da rescisão de contratos CLT e mostra a conta completa, com a lei usada em cada parte.
          </p>
          <ul className="mt-3">
            {LINKS.map(([href, nome]) => (
              <li key={href}>
                <a href={href} className="inline-flex min-h-[2.75rem] items-center underline hover:text-sinal">
                  {nome}
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="privacidade">
          <h2 id="privacidade" className="text-xl text-branco">Privacidade</h2>
          <p className="mt-3">
            A conta é feita no seu aparelho. As datas e os valores que você digita não são enviados nem guardados, e a página não usa cookies nem rastreadores.
          </p>
        </section>
        <section aria-labelledby="termos">
          <h2 id="termos" className="text-xl text-branco">Termos de uso</h2>
          <p className="mt-3">
            O resultado é uma simulação informativa. Não substitui o cálculo da empresa, a conferência do sindicato nem a orientação de um advogado.
          </p>
          <p className="mt-3">
            O{" "}
            <a href={ESCRITORIO.url} target="_blank" rel="noopener" className="underline hover:text-sinal">
              {ESCRITORIO.nome}
              <span className="sr-only"> (abre em nova aba)</span>
            </a>{" "}
            é indicação de quem mantém esta página.
          </p>
        </section>
      </div>
    </footer>
  );
}
