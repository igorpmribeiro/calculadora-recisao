export enum MotivoRescisao {
  PEDIDO_DEMISSAO = "PEDIDO_DEMISSAO",
  DEMISSAO_SEM_JUSTA_CAUSA = "DEMISSAO_SEM_JUSTA_CAUSA",
  DEMISSAO_COM_JUSTA_CAUSA = "DEMISSAO_COM_JUSTA_CAUSA",
  ACORDO = "ACORDO",
}

export interface PeriodoFeriasVencidas {
  id: string;
  anoInicio: number;
}

/** Valores em dinheiro vêm do formulário como texto, em centavos. */
export interface FormData {
  dataAdmissao: string;
  /** Último dia trabalhado (aviso indenizado) ou último dia do aviso trabalhado. */
  dataDemissao: string;
  ultimoSalario: string;
  mediaVariaveis: string;
  dependentes: string;
  motivoRescisao: MotivoRescisao;
  avisoPrevioIndenizado: boolean;
  /** Só no pedido de demissão: o empregado não cumpriu o aviso. */
  avisoNaoCumprido: boolean;
  temFeriasVencidas: boolean;
  feriasPeriodosVencidos: PeriodoFeriasVencidas[];
  incluirFeriasProporcionais: boolean;
  adiantamento13: string;
  saldoFgts: string;
  saqueAniversario: boolean;
}

export interface Resultado {
  motivoRescisao: MotivoRescisao;
  mesesTrabalhados: number;
  diasSaldoSalario: number;
  diasAvisoPago: number;
  avosDecimoTerceiro: number;
  avosDecimoTerceiroAviso: number;
  avosFerias: number;
  avosFeriasAviso: number;

  // Proventos
  saldoSalario: number;
  avisoIndenizado: number;
  decimoTerceiro: number;
  feriasProporcionais: number;
  umTercoFeriasProporcionais: number;
  feriasVencidas: number;
  umTercoFeriasVencidas: number;
  totalVerbas: number;

  // Descontos
  inssSobreSaldoSalario: number;
  inssSobre13: number;
  irrfSobreSalario: number;
  irrfSobre13: number;
  descontoAviso: number;
  descontoAdiantamento13: number;
  totalDescontos: number;
  totalLiquido: number;

  // FGTS
  fgtsEstimado: boolean;
  saldoFgts: number;
  fgtsRescisao: number;
  percentualMulta: number;
  multaFgts: number;
  fgtsTotal: number;
  totalFgtsSaque: number;

  observacoes: string[];
}
