import { forwardRef, useState } from "react";
import { ClipboardDocumentIcon, PrinterIcon } from "@heroicons/react/24/outline";
import { resumoDoMotivo } from "../conteudo";
import { SITE } from "../site";
import { Campos } from "../hooks/useRescisao";
import { MotivoRescisao, Resultado } from "../types/Resultado";
import { formatarData, parseDate } from "../utils/datas";
import { formatCurrency } from "../utils/format";
import { calcularDiasAvisoPrevio, listarPeriodosAquisitivosVencidos } from "../utils/rescisao";

type Linha = [rotulo: string, detalhe: string, valor: number];

const numero = (valor: number) => valor.toLocaleString("pt-BR");

const montarLinhas = (r: Resultado, campos: Campos) => {
  const salario = Number(campos.ultimoSalario) / 100;
  const base = salario + Number(campos.mediaVariaveis) / 100;
  const doAviso = (avos: number) =>
    avos > 0 ? `, com ${avos} ${avos === 1 ? "mês" : "meses"} do aviso` : "";
  const periodos = listarPeriodosAquisitivosVencidos(campos.dataAdmissao, campos.dataDemissao)
    .filter((ano) => campos.feriasPendentes.includes(ano)).length;
  const emDobro = Math.round(r.feriasVencidas / base) - periodos;
  const detalheVencidas = `${periodos} ${periodos === 1 ? "período" : "períodos"}${
    emDobro > 0 ? `, ${emDobro} em dobro` : ""
  }`;
  const presentes = (linhas: Linha[]) => linhas.filter(([, , valor]) => valor > 0);

  return {
    verbas: presentes([
      ["Saldo de salário", `${formatCurrency(salario)} ÷ 30 × ${r.diasSaldoSalario} dias`, r.saldoSalario],
      ["Aviso prévio indenizado", `${formatCurrency(base)} ÷ 30 × ${numero(r.diasAvisoPago)} dias`, r.avisoIndenizado],
      ["13º proporcional", `${r.avosDecimoTerceiro}/12${doAviso(r.avosDecimoTerceiroAviso)}`, r.decimoTerceiro],
      ["Férias proporcionais", `${r.avosFerias}/12${doAviso(r.avosFeriasAviso)}`, r.feriasProporcionais],
      ["Um terço das férias proporcionais", "Adicional da Constituição", r.umTercoFeriasProporcionais],
      ["Férias vencidas", detalheVencidas, r.feriasVencidas],
      ["Um terço das férias vencidas", "Adicional da Constituição", r.umTercoFeriasVencidas],
    ]),
    descontos: presentes([
      ["INSS do salário", "Tabela progressiva", r.inssSobreSaldoSalario],
      ["INSS do 13º", "Calculado em separado", r.inssSobre13],
      ["Imposto de Renda do salário", "Tabela progressiva", r.irrfSobreSalario],
      ["Imposto de Renda do 13º", "Calculado em separado", r.irrfSobre13],
      ["Aviso não cumprido", "CLT, art. 487, § 2º", r.descontoAviso],
      ["13º já recebido", "Valor que você informou", r.descontoAdiantamento13],
    ]),
    fgts: presentes([
      ["Saldo da conta", r.fgtsEstimado ? "Estimativa" : "Valor que você informou", r.saldoFgts],
      ["Depósitos da rescisão", "8% das verbas com FGTS", r.fgtsRescisao],
      [`Multa de ${numero(r.percentualMulta * 100)}%`, "Paga pela empresa", r.multaFgts],
    ]),
  };
};

interface TabelaProps {
  titulo: string;
  linhas: Linha[];
  total: [string, number];
  desconto?: boolean;
}

function Tabela({ titulo, linhas, total, desconto }: TabelaProps) {
  const valor = (n: number) => `${desconto && n > 0 ? "− " : ""}${formatCurrency(n)}`;
  return (
    <table className="mt-8 w-full border-collapse text-left">
      <caption className="mb-2 text-left text-xl font-extrabold">{titulo}</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">Item</th>
          <th scope="col">Valor</th>
        </tr>
      </thead>
      <tbody>
        {linhas.map(([rotulo, detalhe, n]) => (
          <tr key={rotulo} className="border-t border-linha align-baseline">
            <th scope="row" className="py-2.5 pr-4 font-normal leading-snug">
              {rotulo}
              <span className="block text-base text-petroleo-medio">{detalhe}</span>
            </th>
            <td className="whitespace-nowrap py-2.5 text-right font-bold">
              {valor(n)}
            </td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr className="border-t-2 border-petroleo text-lg font-extrabold">
          <th scope="row" className="py-3 pr-4">
            {total[0]}
          </th>
          <td className="whitespace-nowrap py-3 text-right">{valor(total[1])}</td>
        </tr>
      </tfoot>
    </table>
  );
}

interface ExtratoProps {
  resultado: Resultado;
  campos: Campos;
}

export const Extrato = forwardRef<HTMLHeadingElement, ExtratoProps>(function Extrato(
  { resultado: r, campos },
  ref
) {
  const [aviso, setAviso] = useState("");
  const { verbas, descontos, fgts } = montarLinhas(r, campos);

  const diasNaoTrabalhados =
    r.motivoRescisao === MotivoRescisao.DEMISSAO_SEM_JUSTA_CAUSA && campos.avisoEmpresa === "trabalhado"
      ? calcularDiasAvisoPrevio(campos.dataAdmissao, campos.dataDemissao) - 30
      : 0;

  // Prazo de 12 meses para conceder, mais 5 anos para cobrar
  const anoSaida = Number(campos.dataDemissao.slice(0, 4));
  const feriasAntigas = campos.feriasPendentes.some((ano) => anoSaida - ano >= 7);
  const admissao = parseDate(campos.dataAdmissao);
  const saida = parseDate(campos.dataDemissao);

  const copiar = async () => {
    const bloco = (titulo: string, linhas: Linha[]) =>
      linhas.length
        ? [titulo, ...linhas.map(([nome, , n]) => `${nome}: ${formatCurrency(n)}`), ""]
        : [];
    const texto = [
      "Simulação de rescisão",
      ...(admissao && saida
        ? [`Admissão: ${formatarData(admissao)}. Último dia: ${formatarData(saida)}.`]
        : []),
      "",
      ...bloco("VERBAS", verbas),
      ...bloco("DESCONTOS", descontos),
      ...bloco("CONTA DO FGTS", fgts),
      `Líquido pago pela empresa: ${formatCurrency(r.totalLiquido)}`,
      `Saque do FGTS: ${formatCurrency(r.totalFgtsSaque)}`,
      "",
      `Feito em ${SITE.url}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(texto);
      setAviso("Resumo copiado.");
    } catch {
      setAviso("O navegador não permitiu copiar. Use a opção de imprimir.");
    }
  };

  return (
    <section aria-labelledby="extrato-titulo">
      <h2 id="extrato-titulo" ref={ref} tabIndex={-1} className="text-3xl">
        Sua conta, linha por linha
      </h2>
      {admissao && saida && (
        <p className="mt-3 hidden font-bold print:block">
          Admissão: {formatarData(admissao)}. Último dia: {formatarData(saida)}. Salário bruto:{" "}
          {formatCurrency(Number(campos.ultimoSalario) / 100)}.
        </p>
      )}
      <p className="mt-3 max-w-leitura">{resumoDoMotivo(r, campos.saqueAniversario)}</p>

      <Tabela titulo="O que você recebe" linhas={verbas} total={["Total bruto", r.totalVerbas]} />
      <Tabela
        titulo="O que é descontado"
        linhas={descontos}
        total={["Total de descontos", r.totalDescontos]}
        desconto
      />
      <Tabela titulo="Conta do FGTS" linhas={fgts} total={["Total na conta", r.fgtsTotal]} />

      <h3 className="mt-8 text-xl">O que pode mudar este valor</h3>
      <ul className="mt-2 max-w-leitura list-disc space-y-2 pl-5">
        {r.observacoes.map((observacao) => (
          <li key={observacao}>{observacao}</li>
        ))}
        {diasNaoTrabalhados > 0 && (
          <li>
            Seu aviso é de {30 + diasNaoTrabalhados} dias. O TST tem decidido que a empresa só pode exigir 30 trabalhados e deve pagar os outros {diasNaoTrabalhados}. Se eles não foram pagos, esta conta está sem esse valor.
          </li>
        )}
        {r.fgtsEstimado && campos.dataDemissao.slice(0, 4) > String(Number(campos.dataAdmissao.slice(0, 4)) + 2) && (
          <li>Se o seu salário subiu durante o contrato, o saldo real do FGTS tende a ser menor que o estimado.</li>
        )}
        {feriasAntigas && (
          <li>Férias muito antigas podem ter prescrito, e a cobrança delas tem prazo.</li>
        )}
        <li>
          Convenção coletiva, faltas e outros descontos. Compare cada linha com o termo de rescisão que a empresa entregar.
        </li>
      </ul>

      <p className="mt-6 hidden font-bold print:block">
        Simulação informativa. Não substitui o cálculo da empresa, do sindicato ou de um advogado.
      </p>
      <div className="nao-imprime mt-6 flex flex-wrap items-center gap-3">
        <button type="button" className="botao-vazado" onClick={() => window.print()}>
          <PrinterIcon aria-hidden="true" className="h-5 w-5 stroke-2" />
          Imprimir ou salvar PDF
        </button>
        <button type="button" className="botao-vazado" onClick={copiar}>
          <ClipboardDocumentIcon aria-hidden="true" className="h-5 w-5 stroke-2" />
          Copiar resumo
        </button>
        <p role="status" className="font-bold">
          {aviso}
        </p>
      </div>
    </section>
  );
});
