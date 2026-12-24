import { TABELAS_INSS, TABELAS_IRRF, tabelaVigente } from "./tabelas";

/** Arredonda para centavos; o toFixed(6) limpa o erro binário (121,575 → 121,58). */
export const arredondar = (valor: number) =>
  Math.round(Number((valor * 100).toFixed(6))) / 100;

/** INSS progressivo: cada alíquota incide só sobre a fatia da sua faixa. */
export const calculateINSS = (base: number, data: string): number => {
  let imposto = 0;
  let limiteAnterior = 0;

  for (const { limite, aliquota } of tabelaVigente(TABELAS_INSS, data).faixas) {
    if (base <= limiteAnterior) break;
    imposto += (Math.min(base, limite) - limiteAnterior) * aliquota;
    limiteAnterior = limite;
  }

  return arredondar(imposto);
};

/**
 * IRRF sobre um rendimento tributável (saldo de salário ou 13º, sempre em
 * separado). Usa o que for melhor para o trabalhador: deduções legais (INSS e
 * dependentes) ou desconto simplificado.
 */
export const calculateIRRF = (
  rendimento: number,
  inss: number,
  dependentes: number,
  data: string
): number => {
  if (rendimento <= 0) return 0;

  const tabela = tabelaVigente(TABELAS_IRRF, data);
  const deducoes = Math.max(
    inss + dependentes * tabela.deducaoDependente,
    tabela.descontoSimplificado
  );
  const base = Math.max(0, rendimento - deducoes);
  const faixa = tabela.faixas.find(({ limite }) => base <= limite)!;
  const imposto = Math.max(0, base * faixa.aliquota - faixa.deducao);

  // A lei mede a redução pelo rendimento tributável, não pela base já deduzida
  const { reducao } = tabela;
  let valorReducao = 0;
  if (reducao && rendimento <= reducao.limiteIsencao) {
    valorReducao = reducao.reducaoMaxima;
  } else if (reducao && rendimento <= reducao.limiteReducao) {
    valorReducao = reducao.constante - reducao.fator * rendimento;
  }

  return arredondar(Math.max(0, imposto - valorReducao));
};
