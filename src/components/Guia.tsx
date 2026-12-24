import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { DIREITOS, DUVIDAS, VERBAS } from "../conteudo";
import { formatCurrency } from "../utils/format";
import { ANO_FINAL_TABELAS, FaixaINSS, TABELAS_INSS, TABELAS_IRRF } from "../utils/tabelas";

const MOTIVOS_TABELA = ["Sem justa causa", "Acordo", "Pedido", "Justa causa"];

export function Direitos() {
  return (
    <section id="direitos" aria-labelledby="direitos-titulo">
      <h2 id="direitos-titulo" className="max-w-[20ch] text-3xl sm:text-4xl">
        O que você recebe em cada tipo de desligamento
      </h2>
      <table className="mt-8 w-full table-fixed border-collapse text-left text-[0.8125rem] leading-snug min-[360px]:text-[0.875rem] sm:text-[1.0625rem]">
        <caption className="sr-only">Verbas devidas por motivo do desligamento</caption>
        <thead>
          <tr className="cabeca-placa align-bottom">
            <td className="w-[31%] sm:w-[34%]" />
            {MOTIVOS_TABELA.map((motivo) => (
              <th key={motivo} scope="col" className="px-0.5 py-3 font-extrabold sm:px-3">
                {motivo}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {DIREITOS.map(([verba, ...respostas]) => (
            <tr key={verba} className="border-t border-linha">
              <th scope="row" className="py-3 pr-1 font-bold sm:pl-3">
                {verba}
              </th>
              {respostas.map((resposta, i) => (
                <td
                  key={MOTIVOS_TABELA[i]}
                  className={`px-0.5 py-3 sm:px-3 ${resposta === "Não" ? "text-petroleo-medio" : "font-bold"}`}
                >
                  {resposta}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 max-w-leitura text-base leading-snug text-petroleo-medio">
        ¹ Quem optou pelo saque-aniversário saca só a multa. ² Para quem cumpre os requisitos da Lei 7.998/1990.
      </p>
    </section>
  );
}

export function ComoCalcula() {
  return (
    <section id="calculo" aria-labelledby="calculo-titulo">
      <h2 id="calculo-titulo" className="text-3xl sm:text-4xl">
        Como cada verba é calculada
      </h2>
      <p className="mt-4 max-w-leitura">
        Remuneração é o salário bruto mais a média de horas extras, comissões e adicionais.
      </p>
      <dl className="mt-6">
        {VERBAS.map(({ nome, conta, texto }) => (
          <div key={nome} className="border-t border-linha py-5 sm:grid sm:grid-cols-[14rem_1fr] sm:gap-8">
            <dt className="text-xl font-extrabold">{nome}</dt>
            <dd className="mt-1 max-w-leitura sm:mt-0">
              <p className="font-bold">{conta}</p>
              <p className="mt-1">{texto}</p>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const porcentagem = (aliquota: number) =>
  aliquota === 0
    ? "Isento"
    : `${(aliquota * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;

function TabelaFaixas({ titulo, faixas, nota }: { titulo: string; faixas: FaixaINSS[]; nota: string }) {
  return (
    <div>
      <table className="w-full border-collapse text-left">
        <caption className="mb-3 text-left text-xl font-extrabold">{titulo}</caption>
        <thead>
          <tr className="cabeca-placa">
            <th scope="col" className="px-3 py-2">Faixa</th>
            <th scope="col" className="px-3 py-2 text-right">Alíquota</th>
          </tr>
        </thead>
        <tbody>
          {faixas.map(({ limite, aliquota }, i) => (
            <tr key={aliquota} className="border-t border-linha">
              <td className="px-3 py-2.5">
                {limite === Infinity
                  ? `Acima de ${formatCurrency(faixas[i - 1].limite)}`
                  : `Até ${formatCurrency(limite)}`}
              </td>
              <td className="px-3 py-2.5 text-right font-bold">{porcentagem(aliquota)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-base text-petroleo-medio">{nota}</p>
    </div>
  );
}

export function Tabelas() {
  const inss = TABELAS_INSS[TABELAS_INSS.length - 1];
  const irrf = TABELAS_IRRF[TABELAS_IRRF.length - 1];
  return (
    <section id="tabelas" aria-labelledby="tabelas-titulo">
      <h2 id="tabelas-titulo" className="text-3xl sm:text-4xl">
        Tabelas de INSS e Imposto de Renda de {ANO_FINAL_TABELAS}
      </h2>
      <p className="mt-4 max-w-leitura">
        Cada alíquota vale só para a parte do valor que está dentro da faixa. O aviso indenizado e as férias pagas na rescisão não têm esses descontos.
      </p>
      <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
        <TabelaFaixas
          titulo="INSS"
          faixas={inss.faixas}
          nota={`Fonte: ${inss.fonte}. Acima do teto, o desconto não aumenta.`}
        />
        <TabelaFaixas
          titulo="Imposto de Renda"
          faixas={irrf.faixas}
          nota={`Fonte: ${irrf.fonte}.${
            irrf.reducao
              ? ` Quem recebe até ${formatCurrency(irrf.reducao.limiteIsencao)} não paga, e até ${formatCurrency(irrf.reducao.limiteReducao)} há um desconto gradual.`
              : ""
          }`}
        />
      </div>
    </section>
  );
}

export function Duvidas() {
  return (
    <section id="duvidas" aria-labelledby="duvidas-titulo">
      <h2 id="duvidas-titulo" className="text-3xl sm:text-4xl">
        Dúvidas sobre a rescisão
      </h2>
      <div className="mt-6 border-b border-linha">
        {DUVIDAS.map(({ pergunta, resposta }) => (
          <details key={pergunta} className="group border-t border-linha">
            <summary className="flex min-h-[3.5rem] cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-bold leading-snug hover:underline">
              {pergunta}
              <ChevronDownIcon
                aria-hidden="true"
                className="h-6 w-6 shrink-0 stroke-2 transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <p className="max-w-leitura pb-5">{resposta}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
