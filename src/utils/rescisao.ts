import {
  FormData,
  MotivoRescisao,
  PeriodoFeriasVencidas,
  Resultado,
} from "../types/Resultado";

const parseDate = (value: string) => {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
};

const addMonthsClamped = (date: Date, months: number) => {
  const base = new Date(date.getFullYear(), date.getMonth() + months, 1);
  const lastDay = new Date(
    base.getFullYear(),
    base.getMonth() + 1,
    0
  ).getDate();
  return new Date(
    base.getFullYear(),
    base.getMonth(),
    Math.min(date.getDate(), lastDay)
  );
};

const daysBetweenInclusive = (start: Date, end: Date) => {
  const startUtc = Date.UTC(
    start.getFullYear(),
    start.getMonth(),
    start.getDate()
  );
  const endUtc = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  const diff = Math.floor((endUtc - startUtc) / (24 * 60 * 60 * 1000));
  return diff + 1;
};

const countMonthsWith15Days = (start: Date, end: Date) => {
  if (end < start) return 0;
  const cursor = new Date(start.getFullYear(), start.getMonth(), 1);
  const endMonth = new Date(end.getFullYear(), end.getMonth(), 1);
  let count = 0;

  while (cursor <= endMonth) {
    const monthStart = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const monthEnd = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0);
    const rangeStart = start > monthStart ? start : monthStart;
    const rangeEnd = end < monthEnd ? end : monthEnd;

    if (rangeEnd >= rangeStart) {
      const daysWorked = daysBetweenInclusive(rangeStart, rangeEnd);
      if (daysWorked >= 15) {
        count += 1;
      }
    }

    cursor.setMonth(cursor.getMonth() + 1);
  }

  return count;
};

const getStartOfCurrentAquisitivo = (admissao: Date, demissao: Date) => {
  let start = new Date(admissao);
  while (addMonthsClamped(start, 12) <= demissao) {
    start = addMonthsClamped(start, 12);
  }
  return start;
};

const calcularDiasTrabalhadosUltimoMes = (dataDemissao: Date): number => {
  const ultimoDia = dataDemissao.getDate();
  const diasNoMes = new Date(
    dataDemissao.getFullYear(),
    dataDemissao.getMonth() + 1,
    0
  ).getDate();

  if (ultimoDia === diasNoMes) {
    return 30;
  }

  return Math.min(ultimoDia, 30);
};

const calcularFeriasVencidas = (
  salario: number,
  temFeriasVencidas: boolean,
  periodos: PeriodoFeriasVencidas[],
  dataAdmissao: Date,
  dataDemissao: Date
) => {
  if (!temFeriasVencidas || periodos.length === 0) {
    return {
      valorFeriasVencidas: 0,
      umTercoFeriasVencidas: 0,
      feriasVencidasTotal: 0,
    };
  }

  let totalBase = 0;

  periodos.forEach((periodo) => {
    const inicio = new Date(
      periodo.anoInicio,
      dataAdmissao.getMonth(),
      dataAdmissao.getDate()
    );
    const fimAquisitivo = addMonthsClamped(inicio, 12);
    if (dataDemissao < fimAquisitivo) return;

    const fimConcessivo = addMonthsClamped(fimAquisitivo, 12);
    const emDobro = dataDemissao > fimConcessivo;

    totalBase += salario * (emDobro ? 2 : 1);
  });

  const umTercoFeriasVencidas = totalBase / 3;
  const feriasVencidasTotal = totalBase + umTercoFeriasVencidas;

  return {
    valorFeriasVencidas: totalBase,
    umTercoFeriasVencidas,
    feriasVencidasTotal,
  };
};

export const listarPeriodosAquisitivosVencidos = (
  dataAdmissao: string,
  dataDemissao: string
) => {
  const adm = parseDate(dataAdmissao);
  const dem = parseDate(dataDemissao);
  if (!adm || !dem || dem < adm) return [] as number[];

  const anos: number[] = [];
  let start = new Date(adm);

  while (addMonthsClamped(start, 12) <= dem) {
    anos.push(start.getFullYear());
    start = addMonthsClamped(start, 12);
  }

  return anos;
};

export const calcularMesesFeriasProporcionais = (
  dataAdmissao: string,
  dataDemissao: string
) => {
  const adm = parseDate(dataAdmissao);
  const dem = parseDate(dataDemissao);
  if (!adm || !dem || dem < adm) return 0;

  const inicioPeriodo = getStartOfCurrentAquisitivo(adm, dem);
  return countMonthsWith15Days(inicioPeriodo, dem);
};

export const calcularMesesDecimoTerceiro = (
  dataAdmissao: string,
  dataDemissao: string
) => {
  const adm = parseDate(dataAdmissao);
  const dem = parseDate(dataDemissao);
  if (!adm || !dem || dem < adm) return 0;

  const inicioAno = new Date(dem.getFullYear(), 0, 1);
  const inicioCalculo = adm > inicioAno ? adm : inicioAno;

  return countMonthsWith15Days(inicioCalculo, dem);
};

export const calcularMesesTrabalhados = (
  dataAdmissao: string,
  dataDemissao: string
) => {
  const adm = parseDate(dataAdmissao);
  const dem = parseDate(dataDemissao);
  if (!adm || !dem || dem < adm) return 0;

  return countMonthsWith15Days(adm, dem);
};

export const calcularDiasAvisoPrevio = (
  dataAdmissao: string,
  dataDemissao: string
) => {
  const adm = parseDate(dataAdmissao);
  const dem = parseDate(dataDemissao);
  if (!adm || !dem || dem < adm) return 30;

  const diffEmAnos = dem.getFullYear() - adm.getFullYear();
  const mesAtualMaior =
    dem.getMonth() > adm.getMonth() ||
    (dem.getMonth() === adm.getMonth() && dem.getDate() >= adm.getDate());
  const anosCompletos = mesAtualMaior ? diffEmAnos : diffEmAnos - 1;
  const diasAdicionais = Math.max(0, anosCompletos * 3);
  const diasAviso = 30 + diasAdicionais;

  return Math.min(90, Math.max(30, diasAviso));
};

export const calcularRescisao = (formData: FormData): Resultado => {
  const salario = Number(formData.ultimoSalario) / 100;
  const adm = parseDate(formData.dataAdmissao);
  const dem = parseDate(formData.dataDemissao);

  if (!salario || !adm || !dem || dem < adm) {
    return {
      mesesTrabalhados: 0,
      mesesDecimoTerceiro: 0,
      mesesFeriasProporcionais: 0,
      saldoSalario: 0,
      valorFeriasProporcionais: 0,
      umTercoFerias: 0,
      feriasVencidasTotal: 0,
      valorFeriasVencidas: 0,
      umTercoFeriasVencidas: 0,
      decimoTerceiro: 0,
      avisoIndenizado: 0,
      saldoFgts: 0,
      fgtsSobreSaldo: 0,
      fgtsSobreAviso: 0,
      fgtsSobre13: 0,
      fgtsTotal: 0,
      multaFgts: 0,
      totalVerbas: 0,
      totalGeral: 0,
      decimoTerceiroSobreAviso: 0,
      feriasProporcionaisSobreAviso: 0,
      umTercoFeriasSobreAviso: 0,
      motivoRescisao: formData.motivoRescisao,
    };
  }

  const diasAvisoInformado = Number(formData.diasAvisoPrevio) || 30;
  const diasAviso = Math.min(90, Math.max(30, diasAvisoInformado));

  const mesesTrabalhados = calcularMesesTrabalhados(
    formData.dataAdmissao,
    formData.dataDemissao
  );

  const mesesDecimoTerceiro = calcularMesesDecimoTerceiro(
    formData.dataAdmissao,
    formData.dataDemissao
  );

  const mesesFeriasProporcionais = calcularMesesFeriasProporcionais(
    formData.dataAdmissao,
    formData.dataDemissao
  );

  const consideraAviso =
    formData.motivoRescisao === MotivoRescisao.DEMISSAO_SEM_JUSTA_CAUSA ||
    formData.motivoRescisao === MotivoRescisao.ACORDO;

  const diasAvisoPago =
    consideraAviso && formData.avisoPrevioIndenizado
      ? formData.motivoRescisao === MotivoRescisao.ACORDO
        ? Math.ceil(diasAviso / 2)
        : diasAviso
      : 0;

  const avisoIndenizado = diasAvisoPago
    ? (salario / 30) * diasAvisoPago
    : 0;

  const avosAviso = diasAvisoPago
    ? Math.floor(diasAvisoPago / 30) + (diasAvisoPago % 30 >= 15 ? 1 : 0)
    : 0;

  const mesesDecimoTerceiroTotal = Math.min(12, mesesDecimoTerceiro + avosAviso);
  const mesesFeriasTotal = Math.min(12, mesesFeriasProporcionais + avosAviso);

  const decimoTerceiro =
    formData.motivoRescisao === MotivoRescisao.DEMISSAO_COM_JUSTA_CAUSA
      ? 0
      : Number(((salario * mesesDecimoTerceiroTotal) / 12).toFixed(2));

  const decimoTerceiroSobreAviso = Number(
    ((salario / 12) * avosAviso).toFixed(2)
  );

  const feriasProporcionaisBase = formData.incluirFeriasProporcionais
    ? Number(((salario * mesesFeriasTotal) / 12).toFixed(2))
    : 0;

  const feriasProporcionais =
    formData.motivoRescisao === MotivoRescisao.DEMISSAO_COM_JUSTA_CAUSA
      ? 0
      : feriasProporcionaisBase;

  const umTercoFerias = Number((feriasProporcionais / 3).toFixed(2));

  const feriasProporcionaisSobreAviso = Number(
    ((salario / 12) * avosAviso).toFixed(2)
  );
  const umTercoFeriasSobreAviso = Number(
    (feriasProporcionaisSobreAviso / 3).toFixed(2)
  );

  const {
    valorFeriasVencidas,
    umTercoFeriasVencidas,
    feriasVencidasTotal,
  } = calcularFeriasVencidas(
    salario,
    formData.temFeriasVencidas,
    formData.feriasPeriodosVencidos,
    adm,
    dem
  );

  const diasTrabalhados = calcularDiasTrabalhadosUltimoMes(dem);
  const saldoSalario = Number(((salario / 30) * diasTrabalhados).toFixed(2));

  const fgtsSobreSaldo = Number((saldoSalario * 0.08).toFixed(2));
  const fgtsSobreAviso = Number((avisoIndenizado * 0.08).toFixed(2));
  const fgtsSobre13 = Number((decimoTerceiro * 0.08).toFixed(2));

  const fimMesAnterior = new Date(dem.getFullYear(), dem.getMonth(), 0);
  const mesesFgts = countMonthsWith15Days(adm, fimMesAnterior);
  const saldoFgts = Number((salario * 0.08 * mesesFgts).toFixed(2));

  const fgtsDepositos = Number(
    (saldoFgts + fgtsSobreSaldo + fgtsSobreAviso + fgtsSobre13).toFixed(2)
  );

  const multaFgts =
    formData.motivoRescisao === MotivoRescisao.DEMISSAO_SEM_JUSTA_CAUSA
      ? Number((fgtsDepositos * 0.4).toFixed(2))
      : formData.motivoRescisao === MotivoRescisao.ACORDO
      ? Number((fgtsDepositos * 0.2).toFixed(2))
      : 0;

  const totalVerbas = Number(
    (
      saldoSalario +
      feriasProporcionais +
      umTercoFerias +
      feriasVencidasTotal +
      decimoTerceiro +
      avisoIndenizado
    ).toFixed(2)
  );

  const fgtsTotal = Number((fgtsDepositos + multaFgts).toFixed(2));

  const totalGeral = Number((totalVerbas + fgtsTotal).toFixed(2));

  return {
    mesesTrabalhados,
    mesesDecimoTerceiro: mesesDecimoTerceiroTotal,
    mesesFeriasProporcionais: mesesFeriasTotal,
    saldoSalario,
    valorFeriasProporcionais: feriasProporcionais,
    umTercoFerias,
    feriasVencidasTotal,
    valorFeriasVencidas,
    umTercoFeriasVencidas,
    decimoTerceiro,
    avisoIndenizado,
    saldoFgts,
    fgtsSobreSaldo,
    fgtsSobreAviso,
    fgtsSobre13,
    fgtsTotal,
    multaFgts,
    totalVerbas,
    totalGeral,
    decimoTerceiroSobreAviso,
    feriasProporcionaisSobreAviso,
    umTercoFeriasSobreAviso,
    motivoRescisao: formData.motivoRescisao,
  };
};
