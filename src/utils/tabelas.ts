/**
 * Tabelas oficiais por vigência. Para atualizar (ex.: INSS de 2027), inclua uma
 * nova entrada no fim da lista: o cálculo escolhe pela data do desligamento.
 */

export interface FaixaINSS {
  limite: number;
  aliquota: number;
}

export interface FaixaIRRF extends FaixaINSS {
  deducao: number;
}

interface TabelaINSS {
  inicio: string;
  fonte: string;
  faixas: FaixaINSS[];
}

interface TabelaIRRF {
  inicio: string;
  fonte: string;
  faixas: FaixaIRRF[];
  descontoSimplificado: number;
  deducaoDependente: number;
  /** Redução mensal da Lei 15.270/2025 (também vale para o 13º). */
  reducao?: {
    limiteIsencao: number;
    reducaoMaxima: number;
    limiteReducao: number;
    constante: number;
    fator: number;
  };
}

export const TABELAS_INSS: TabelaINSS[] = [
  {
    inicio: "2025-01-01",
    fonte: "Portaria Interministerial MPS/MF nº 6/2025",
    faixas: [
      { limite: 1518.0, aliquota: 0.075 },
      { limite: 2793.88, aliquota: 0.09 },
      { limite: 4190.83, aliquota: 0.12 },
      { limite: 8157.41, aliquota: 0.14 },
    ],
  },
  {
    inicio: "2026-01-01",
    fonte: "Portaria Interministerial MPS/MF nº 13/2026",
    faixas: [
      { limite: 1621.0, aliquota: 0.075 },
      { limite: 2902.84, aliquota: 0.09 },
      { limite: 4354.27, aliquota: 0.12 },
      { limite: 8475.55, aliquota: 0.14 },
    ],
  },
];

const FAIXAS_IRRF_LEI_15191: FaixaIRRF[] = [
  { limite: 2428.8, aliquota: 0, deducao: 0 },
  { limite: 2826.65, aliquota: 0.075, deducao: 182.16 },
  { limite: 3751.05, aliquota: 0.15, deducao: 394.16 },
  { limite: 4664.68, aliquota: 0.225, deducao: 675.49 },
  { limite: Infinity, aliquota: 0.275, deducao: 908.73 },
];

export const TABELAS_IRRF: TabelaIRRF[] = [
  {
    inicio: "2025-01-01",
    fonte: "Lei 14.848/2024",
    faixas: [
      { limite: 2259.2, aliquota: 0, deducao: 0 },
      { limite: 2826.65, aliquota: 0.075, deducao: 169.44 },
      { limite: 3751.05, aliquota: 0.15, deducao: 381.44 },
      { limite: 4664.68, aliquota: 0.225, deducao: 662.77 },
      { limite: Infinity, aliquota: 0.275, deducao: 896.0 },
    ],
    descontoSimplificado: 564.8,
    deducaoDependente: 189.59,
  },
  {
    inicio: "2025-05-01",
    fonte: "Lei 15.191/2025",
    faixas: FAIXAS_IRRF_LEI_15191,
    descontoSimplificado: 607.2,
    deducaoDependente: 189.59,
  },
  {
    inicio: "2026-01-01",
    fonte: "Leis 15.191/2025 e 15.270/2025",
    faixas: FAIXAS_IRRF_LEI_15191,
    descontoSimplificado: 607.2,
    deducaoDependente: 189.59,
    reducao: {
      limiteIsencao: 5000,
      reducaoMaxima: 312.89,
      limiteReducao: 7350,
      constante: 978.62,
      fator: 0.133145,
    },
  },
];

/** Período em que as tabelas acima foram conferidas com a legislação. */
export const ANO_INICIAL_TABELAS = 2025;
export const ANO_FINAL_TABELAS = 2026;

/** `data` em AAAA-MM-DD. Antes da primeira vigência, usa a mais antiga. */
export const tabelaVigente = <T extends { inicio: string }>(
  tabelas: T[],
  data: string
): T => tabelas.filter((t) => t.inicio <= data).pop() ?? tabelas[0];
