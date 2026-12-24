import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { ESCRITORIO } from "../conteudo";

/** Texto informativo: sem promessa, preço ou convite a litígio (Provimento 205/2021 da OAB). */
export function Escritorio() {
  return (
    <aside aria-label={ESCRITORIO.nome} className="nao-imprime rounded-placa border-2 border-petroleo bg-branco px-6 py-7 sm:px-8">
      <div className="gap-10 lg:flex lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl">{ESCRITORIO.nome}</h2>
          <p className="mt-3 max-w-[56ch]">
            Escritório que atende direito do trabalho, indicado por quem mantém esta calculadora.
          </p>
        </div>
        <a href={ESCRITORIO.url} target="_blank" rel="noopener" className="botao-vazado mt-5 shrink-0 lg:mt-0">
          Conhecer o escritório
          <ArrowTopRightOnSquareIcon aria-hidden="true" className="h-5 w-5 stroke-2" />
          <span className="sr-only">(abre em nova aba)</span>
        </a>
      </div>
    </aside>
  );
}
