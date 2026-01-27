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

  // Verbas (Proventos)
  saldoSalario: number;
  valorFeriasProporcionais: number;
  umTercoFerias: number;
  valorFeriasVencidas: number;
  umTercoFeriasVencidas: number;
  feriasVencidasTotal: number;
  decimoTerceiro: number;
  avisoIndenizado: number;
  
  // FGTS
  saldoFgts: number;
  fgtsSobreSaldo: number;
  fgtsSobre13: number;
  fgtsSobreAviso: number;
  fgtsTotal: number;
  multaFgts: number;

  // Verbas sobre Aviso
  decimoTerceiroSobreAviso: number;
  feriasProporcionaisSobreAviso: number;
  umTercoFeriasSobreAviso: number;

  // Descontos
  inssSobreSaldoSalario: number;
  inssSobre13: number;
  irrfSobreSalario: number;
  irrfSobre13: number;
  irrfSobreFerias: number;
  totalDescontos: number;

  // Totais
  totalVerbas: number; // Bruto das verbas recisórias
  totalLiquido: number; // Liquido a receber
  totalFgtsSaque: number; // Valor disponível para saque do FGTS (Saldo + Multa)
}
