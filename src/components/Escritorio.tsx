import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { ESCRITORIO } from "../conteudo";

interface EscritorioProps {
  id: string;
  titulo: string;
}

/** Convite ao contato, sem promessa, preço ou convite a litígio (Provimento 205/2021 da OAB). */
export function Escritorio({ id, titulo }: EscritorioProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="nao-imprime rounded-placa bg-sinal px-6 py-8 sm:px-10 sm:py-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
        <div className="max-w-[56ch]">
          <h2 id={`${id}-titulo`} className="text-3xl sm:text-4xl">
            {titulo}
          </h2>
          <p className="mt-4 text-lg leading-snug">
            Entre em contato com o <strong>{ESCRITORIO.nome}</strong>. O escritório atende direito do trabalho, tem sede em Belo Horizonte e atua em todo o Brasil.
          </p>
        </div>
        <div className="w-full sm:w-auto">
          <a
            href={ESCRITORIO.contato}
            target="_blank"
            rel="noopener"
            className="botao-cheio min-h-[3.5rem] w-full px-4 text-xl sm:w-auto sm:px-7"
          >
            Entrar em contato
            <ArrowTopRightOnSquareIcon aria-hidden="true" className="h-6 w-6 stroke-2" />
            <span className="sr-only">(abre em nova aba)</span>
          </a>
          <p className="mt-3 text-base leading-snug">Indicação de quem mantém esta calculadora.</p>
        </div>
      </div>
    </section>
  );
}
