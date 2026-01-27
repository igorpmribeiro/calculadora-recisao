export enum MotivoRescisao {
  PEDIDO_DEMISSAO = "PEDIDO_DEMISSAO",
  DEMISSAO_SEM_JUSTA_CAUSA = "DEMISSAO_SEM_JUSTA_CAUSA",
  DEMISSAO_COM_JUSTA_CAUSA = "DEMISSAO_COM_JUSTA_CAUSA",
  ACORDO = "ACORDO",
}

export interface PeriodoFeriasVencidas {
  id: string;
  anoInicio: number;
  anoFim: number;
}

export interface FormData {
  dataAdmissao: string;
  dataDemissao: string;
  ultimoSalario: string;
  diasAvisoPrevio: string;
  motivoRescisao: MotivoRescisao;
  avisoPrevioIndenizado: boolean;
  temFeriasVencidas: boolean;
  feriasPeriodosVencidos: PeriodoFeriasVencidas[];
  incluirFeriasProporcionais: boolean;
}

export interface Resultado {
  mesesTrabalhados: number;
  mesesDecimoTerceiro: number;
  mesesFeriasProporcionais: number;
  motivoRescisao: MotivoRescisao;
  saldoSalario: number;
  valorFeriasProporcionais: number;
  umTercoFerias: number;
  valorFeriasVencidas: number;
  umTercoFeriasVencidas: number;
  feriasVencidasTotal: number;
  decimoTerceiro: number;
  avisoIndenizado: number;
  saldoFgts: number;
  fgtsSobreSaldo: number;
  fgtsSobre13: number;
  fgtsSobreAviso: number;
  fgtsTotal: number;
  multaFgts: number;
  totalVerbas: number;
  totalGeral: number;
  decimoTerceiroSobreAviso: number;
  feriasProporcionaisSobreAviso: number;
  umTercoFeriasSobreAviso: number;
}
