import { forwardRef } from "react";
import { NOME_CAMPO, Rescisao, CampoObrigatorio } from "../hooks/useRescisao";
import { addDays, formatarData, parseDate } from "../utils/datas";
import { formatCurrency } from "../utils/format";

const VALOR = "valor-liquido";

/** Placa fixa: diz o que falta e, depois, quanto a pessoa recebe. */
export const PlacaResultado = forwardRef<HTMLHeadingElement, { rescisao: Rescisao }>(
  function PlacaResultado({ rescisao: { campos, erros, resultado } }, ref) {
    const saida = parseDate(campos.dataDemissao);
    const faltam = (Object.keys(erros) as CampoObrigatorio[]).map((c) => NOME_CAMPO[c]);

    return (
      <div className="placa px-7 py-7">
        <h2 ref={ref} tabIndex={-1} aria-describedby={resultado ? VALOR : undefined} className="text-xl">
          {resultado ? "Você recebe da empresa" : "Quanto você recebe"}
        </h2>
        {resultado ? (
          <div className="revela">
            <p id={VALOR} className="mt-1 text-[clamp(2.25rem,10vw,2.875rem)] font-black leading-none tracking-[-0.02em] text-sinal tabular-nums">
              {formatCurrency(resultado.totalLiquido)}
            </p>
            <p className="mt-2 leading-snug text-petroleo-claro">
              Estimativa do valor líquido, já com os descontos.
              {saida && <> Prazo para pagar: {formatarData(addDays(saida, 10))}.</>}
            </p>
            <dl className="mt-5 space-y-3 border-t-2 border-petroleo-medio pt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <dt>
                  Saque do FGTS
                </dt>
                <dd className="text-xl font-bold tabular-nums">
                  {resultado.totalFgtsSaque > 0 ? formatCurrency(resultado.totalFgtsSaque) : "Não há"}
                </dd>
                {resultado.multaFgts > 0 && (
                  <dd className="basis-full text-base leading-snug text-petroleo-claro">
                    {resultado.fgtsEstimado ? "Saldo estimado, com multa" : "Com a multa"} de{" "}
                    {formatCurrency(resultado.multaFgts)}
                  </dd>
                )}
              </div>
              {resultado.totalFgtsSaque > 0 && (
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <dt>Somando os dois</dt>
                  <dd className="text-xl font-bold tabular-nums">
                    {formatCurrency(resultado.totalLiquido + resultado.totalFgtsSaque)}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        ) : (
          <>
            <p aria-hidden="true" className="mt-1 text-[2.875rem] font-black leading-none text-sinal">
              R$ –
            </p>
            <p className="mt-3 font-bold">Para calcular, falta:</p>
            <ul className="mt-1 leading-snug text-petroleo-claro">
              {faltam.map((nome) => (
                <li key={nome} className="py-0.5 first-letter:uppercase">
                  {nome}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    );
  }
);
