import { FormData, MotivoRescisao, Resultado } from "../types/Resultado";
import {
  addDays,
  addMonths,
  diasComerciaisNoMes,
  diffDias,
  mesesCivisCom15Dias,
  mesesCompletos,
  parseDate,
} from "./datas";
import { arredondar, calculateINSS, calculateIRRF } from "./descontos";
import { ANO_FINAL_TABELAS, ANO_INICIAL_TABELAS } from "./tabelas";

const ALIQUOTA_FGTS = 0.08;
const LIMITE_SAQUE_ACORDO = 0.8; // CLT, art. 484-A, §1º

const PERCENTUAL_MULTA: Record<MotivoRescisao, number> = {
  [MotivoRescisao.DEMISSAO_SEM_JUSTA_CAUSA]: 0.4,
  [MotivoRescisao.ACORDO]: 0.2,
  [MotivoRescisao.PEDIDO_DEMISSAO]: 0,
  [MotivoRescisao.DEMISSAO_COM_JUSTA_CAUSA]: 0,
};

const centavos = (valor: string) => Number(valor || 0) / 100;

/** Contrato válido, com `fim` exclusivo (dia seguinte ao desligamento). */
const lerContrato = (dataAdmissao: string, dataDemissao: string) => {
  const inicio = parseDate(dataAdmissao);
  const demissao = parseDate(dataDemissao);
  if (!inicio || !demissao || demissao < inicio) return null;
  return { inicio, demissao, fim: addDays(demissao, 1) };
};

/** Início do período aquisitivo em curso na data do desligamento. */
const inicioAquisitivoAtual = (inicio: Date, fim: Date) =>
  addMonths(inicio, Math.floor(mesesCompletos(inicio, fim) / 12) * 12);

/** CLT, art. 146: 1/12 por mês do período aquisitivo ou fração acima de 14 dias. */
const avosFerias = (inicioPeriodo: Date, fim: Date) => {
  const meses = mesesCompletos(inicioPeriodo, fim);
  return meses + (diffDias(addMonths(inicioPeriodo, meses), fim) > 14 ? 1 : 0);
};

/** Avos no ano do desligamento; o aviso projetado pode avançar pelo ano seguinte. */
const avos13 = (inicio: Date, demissao: Date, fim: Date) => {
  const inicioAno = new Date(demissao.getFullYear(), 0, 1);
  return mesesCivisCom15Dias(inicio > inicioAno ? inicio : inicioAno, fim);
};

/** Ano de início de cada período aquisitivo já completo. */
export const listarPeriodosAquisitivosVencidos = (
  dataAdmissao: string,
  dataDemissao: string
): number[] => {
  const contrato = lerContrato(dataAdmissao, dataDemissao);
  if (!contrato) return [];
  const anos = Math.floor(mesesCompletos(contrato.inicio, contrato.fim) / 12);
  return Array.from({ length: anos }, (_, i) => contrato.inicio.getFullYear() + i);
};

export const calcularMesesFeriasProporcionais = (
  dataAdmissao: string,
  dataDemissao: string
): number => {
  const contrato = lerContrato(dataAdmissao, dataDemissao);
  if (!contrato) return 0;
  const { inicio, fim } = contrato;
  return avosFerias(inicioAquisitivoAtual(inicio, fim), fim);
};

/** Lei 12.506/2011: 30 dias + 3 por ano completo, até 90. */
export const calcularDiasAvisoPrevio = (
  dataAdmissao: string,
  dataDemissao: string
): number => {
  const contrato = lerContrato(dataAdmissao, dataDemissao);
  if (!contrato) return 30;
  const anos = Math.floor(mesesCompletos(contrato.inicio, contrato.fim) / 12);
  return Math.min(90, 30 + anos * 3);
};

/**
 * Depósitos até o mês anterior ao desligamento, supondo a remuneração atual em
 * todo o contrato: salários, 13º dos anos anteriores e 1/3 das férias gozadas.
 */
const estimarSaldoFgts = (
  remuneracao: number,
  inicio: Date,
  demissao: Date,
  periodosGozados: number
) => {
  const mesRescisao = new Date(demissao.getFullYear(), demissao.getMonth(), 1);
  let base = 0;
  let mes = new Date(inicio.getFullYear(), inicio.getMonth(), 1);
  while (mes < mesRescisao) {
    const proximo = new Date(mes.getFullYear(), mes.getMonth() + 1, 1);
    base += (remuneracao / 30) * diasComerciaisNoMes(inicio, proximo);
    mes = proximo;
  }
  for (let ano = inicio.getFullYear(); ano < demissao.getFullYear(); ano += 1) {
    const de = ano === inicio.getFullYear() ? inicio : new Date(ano, 0, 1);
    base +=
      (remuneracao / 12) * mesesCivisCom15Dias(de, new Date(ano + 1, 0, 1));
  }
  base += (remuneracao / 3) * periodosGozados;
  return arredondar(base * ALIQUOTA_FGTS);
};

/** Retorna null se faltar salário ou se as datas forem inválidas. */
export const calcularRescisao = (formData: FormData): Resultado | null => {
  const contrato = lerContrato(formData.dataAdmissao, formData.dataDemissao);
  const salario = centavos(formData.ultimoSalario);
  if (!contrato || salario <= 0) return null;

  const { inicio, demissao, fim } = contrato;
  const { motivoRescisao: motivo, dataDemissao } = formData;
  // Horas extras, comissões e adicionais habituais entram em aviso, 13º e férias
  const remuneracao = salario + centavos(formData.mediaVariaveis);
  const dependentes = Math.max(0, Math.floor(Number(formData.dependentes) || 0));
  const justaCausa = motivo === MotivoRescisao.DEMISSAO_COM_JUSTA_CAUSA;
  const acordo = motivo === MotivoRescisao.ACORDO;
  const pedido = motivo === MotivoRescisao.PEDIDO_DEMISSAO;
  const observacoes: string[] = [];

  // --- Aviso prévio ---
  const temAvisoIndenizado =
    formData.avisoPrevioIndenizado && !justaCausa && !pedido;
  const diasAviso = temAvisoIndenizado
    ? calcularDiasAvisoPrevio(formData.dataAdmissao, dataDemissao)
    : 0;
  const diasAvisoPago = acordo ? diasAviso / 2 : diasAviso;
  const avisoIndenizado = arredondar((remuneracao / 30) * diasAvisoPago);
  // O aviso indenizado integra o tempo de serviço (CLT, art. 487, §1º)
  const fimProjetado = addDays(fim, Math.ceil(diasAvisoPago));
  if (acordo && temAvisoIndenizado) {
    observacoes.push(
      "No acordo, o aviso é pago pela metade e projetamos no 13º e nas férias só os dias pagos. Há quem defenda a projeção integral."
    );
  }

  // --- Saldo de salário ---
  const diasSaldoSalario = diasComerciaisNoMes(inicio, fim);
  const saldoSalario = arredondar((salario / 30) * diasSaldoSalario);

  // --- 13º proporcional ---
  const avosDecimoTerceiro = justaCausa
    ? 0
    : avos13(inicio, demissao, fimProjetado);
  const avosDecimoTerceiroAviso = justaCausa
    ? 0
    : avosDecimoTerceiro - avos13(inicio, demissao, fim);
  const decimoTerceiro = arredondar((remuneracao / 12) * avosDecimoTerceiro);

  // --- Férias proporcionais ---
  const inicioPeriodo = inicioAquisitivoAtual(inicio, fim);
  const temFeriasProporcionais =
    formData.incluirFeriasProporcionais && !justaCausa;
  const avosFeriasTotal = temFeriasProporcionais
    ? avosFerias(inicioPeriodo, fimProjetado)
    : 0;
  const avosFeriasAviso = temFeriasProporcionais
    ? avosFeriasTotal - avosFerias(inicioPeriodo, fim)
    : 0;
  const feriasProporcionais = arredondar((remuneracao / 12) * avosFeriasTotal);
  const umTercoFeriasProporcionais = arredondar(feriasProporcionais / 3);

  // --- Férias vencidas (devidas em qualquer motivo) ---
  const periodosCompletos = listarPeriodosAquisitivosVencidos(
    formData.dataAdmissao,
    dataDemissao
  );
  const periodosVencidos = formData.temFeriasVencidas
    ? periodosCompletos.filter((ano) =>
        formData.feriasPeriodosVencidos.some((p) => p.anoInicio === ano)
      )
    : [];
  const feriasVencidas = arredondar(
    periodosVencidos.reduce((total, ano) => {
      // Em dobro se o período concessivo já terminou (CLT, art. 137)
      const fimConcessivo = addMonths(
        inicio,
        (ano - inicio.getFullYear() + 2) * 12
      );
      return total + remuneracao * (fim > fimConcessivo ? 2 : 1);
    }, 0)
  );
  const umTercoFeriasVencidas = arredondar(feriasVencidas / 3);

  const totalVerbas = arredondar(
    saldoSalario +
      avisoIndenizado +
      decimoTerceiro +
      feriasProporcionais +
      umTercoFeriasProporcionais +
      feriasVencidas +
      umTercoFeriasVencidas
  );

  // --- Descontos: aviso e férias indenizados não têm INSS nem IRRF ---
  const inssSobreSaldoSalario = calculateINSS(saldoSalario, dataDemissao);
  const inssSobre13 = calculateINSS(decimoTerceiro, dataDemissao);
  const irrfSobreSalario = calculateIRRF(
    saldoSalario,
    inssSobreSaldoSalario,
    dependentes,
    dataDemissao
  );
  const irrfSobre13 = calculateIRRF(
    decimoTerceiro,
    inssSobre13,
    dependentes,
    dataDemissao
  );
  // CLT, art. 487, §2º, limitado a uma remuneração (art. 477, §5º)
  const descontoAviso = pedido && formData.avisoNaoCumprido ? salario : 0;
  const descontoAdiantamento13 = centavos(formData.adiantamento13);
  const totalDescontos = arredondar(
    inssSobreSaldoSalario +
      inssSobre13 +
      irrfSobreSalario +
      irrfSobre13 +
      descontoAviso +
      descontoAdiantamento13
  );
  if (totalDescontos > totalVerbas) {
    observacoes.push(
      "Os descontos passaram das verbas: o líquido foi mostrado como zero."
    );
  }

  // --- FGTS ---
  const fgtsEstimado = !formData.saldoFgts;
  const saldoFgts = fgtsEstimado
    ? estimarSaldoFgts(
        remuneracao,
        inicio,
        demissao,
        periodosCompletos.length - periodosVencidos.length
      )
    : centavos(formData.saldoFgts);
  if (fgtsEstimado) {
    observacoes.push(
      "O saldo do FGTS é uma estimativa com a remuneração atual, sem juros nem saques. Informe o valor do extrato para um resultado melhor."
    );
  }
  // No extrato, o depósito sobre o adiantamento do 13º já foi feito
  const base13Fgts = fgtsEstimado
    ? decimoTerceiro
    : Math.max(0, decimoTerceiro - descontoAdiantamento13);
  const fgtsSemAviso = arredondar(
    (saldoSalario + base13Fgts) * ALIQUOTA_FGTS
  );
  const fgtsSobreAviso = arredondar(avisoIndenizado * ALIQUOTA_FGTS);
  const fgtsRescisao = arredondar(fgtsSemAviso + fgtsSobreAviso);
  // O depósito sobre o aviso indenizado não entra na base (OJ 42, II, SDI-1/TST)
  const percentualMulta = PERCENTUAL_MULTA[motivo];
  const multaFgts = arredondar((saldoFgts + fgtsSemAviso) * percentualMulta);
  const fgtsTotal = arredondar(saldoFgts + fgtsRescisao + multaFgts);

  let totalFgtsSaque = 0;
  if (percentualMulta > 0) {
    if (formData.saqueAniversario) {
      totalFgtsSaque = multaFgts;
      observacoes.push(
        "Com o saque-aniversário ativo, consideramos só a multa como disponível; o saldo continua na conta."
      );
    } else {
      totalFgtsSaque = acordo
        ? arredondar(fgtsTotal * LIMITE_SAQUE_ACORDO)
        : fgtsTotal;
    }
  }

  const ano = demissao.getFullYear();
  if (ano < ANO_INICIAL_TABELAS || ano > ANO_FINAL_TABELAS) {
    observacoes.push(
      `As tabelas de INSS e IRRF cobrem ${ANO_INICIAL_TABELAS} e ${ANO_FINAL_TABELAS}. Para ${ano}, usamos a mais próxima, e os descontos podem mudar.`
    );
  }

  return {
    motivoRescisao: motivo,
    mesesTrabalhados: mesesCompletos(inicio, fim),
    diasSaldoSalario,
    diasAvisoPago,
    avosDecimoTerceiro,
    avosDecimoTerceiroAviso,
    avosFerias: avosFeriasTotal,
    avosFeriasAviso,
    saldoSalario,
    avisoIndenizado,
    decimoTerceiro,
    feriasProporcionais,
    umTercoFeriasProporcionais,
    feriasVencidas,
    umTercoFeriasVencidas,
    totalVerbas,
    inssSobreSaldoSalario,
    inssSobre13,
    irrfSobreSalario,
    irrfSobre13,
    descontoAviso,
    descontoAdiantamento13,
    totalDescontos,
    totalLiquido: Math.max(0, arredondar(totalVerbas - totalDescontos)),
    fgtsEstimado,
    saldoFgts,
    fgtsRescisao,
    percentualMulta,
    multaFgts,
    fgtsTotal,
    totalFgtsSaque,
    observacoes,
  };
};
