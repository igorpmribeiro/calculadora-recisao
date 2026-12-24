import { describe, expect, it, test } from "vitest";
import { FormData, MotivoRescisao } from "../types/Resultado";
import { calculateINSS, calculateIRRF } from "./descontos";
import {
  calcularDiasAvisoPrevio,
  calcularMesesFeriasProporcionais,
  calcularRescisao,
  listarPeriodosAquisitivosVencidos,
} from "./rescisao";

const form = (dados: Partial<FormData> = {}): FormData => ({
  dataAdmissao: "2024-03-01",
  dataDemissao: "2026-06-30",
  ultimoSalario: "300000",
  mediaVariaveis: "",
  dependentes: "",
  motivoRescisao: MotivoRescisao.DEMISSAO_SEM_JUSTA_CAUSA,
  avisoPrevioIndenizado: true,
  avisoNaoCumprido: false,
  temFeriasVencidas: false,
  feriasPeriodosVencidos: [],
  incluirFeriasProporcionais: true,
  adiantamento13: "",
  saldoFgts: "1000000",
  saqueAniversario: false,
  ...dados,
});
const calc = (dados?: Partial<FormData>) => calcularRescisao(form(dados))!;

describe("INSS", () => {
  test.each([
    [0, 0],
    [1621, 121.58],
    [3000, 248.6],
    [8475.55, 988.09],
    [20000, 988.09],
  ])("2026: base %d desconta %d", (base, esperado) => {
    expect(calculateINSS(base, "2026-06-30")).toBe(esperado);
  });

  it("usa a tabela da data do desligamento", () => {
    expect(calculateINSS(8157.41, "2025-12-31")).toBe(951.63);
  });
});

describe("IRRF", () => {
  it("zera até R$ 5.000 em 2026", () => {
    expect(calculateIRRF(5000, 0, 0, "2026-01-01")).toBe(0);
  });

  it("aplica a redução gradual entre R$ 5.000 e R$ 7.350", () => {
    // base 6000 - 641,52; imposto 564,85; redução 179,75
    expect(calculateIRRF(6000, 641.52, 0, "2026-06-30")).toBe(385.1);
  });

  it("não reduz acima de R$ 7.350", () => {
    // base 10000 - 988,09; 27,5% - 908,73
    expect(calculateIRRF(10000, 988.09, 0, "2026-06-30")).toBe(1569.55);
  });

  it("considera dependentes quando superam o desconto simplificado", () => {
    expect(calculateIRRF(10000, 988.09, 2, "2026-06-30")).toBe(1465.27);
  });

  it("não aplica a redução de 2026 em 2025", () => {
    expect(calculateIRRF(5000, 0, 0, "2025-06-30")).toBe(312.89);
  });
});

describe("contagem de tempo", () => {
  it("fecha o período aquisitivo na véspera do aniversário", () => {
    expect(listarPeriodosAquisitivosVencidos("2025-01-10", "2026-01-08")).toEqual([]);
    expect(listarPeriodosAquisitivosVencidos("2025-01-10", "2026-01-09")).toEqual([2025]);
  });

  test.each([
    ["2026-02-23", 1], // 1 mês e 14 dias
    ["2026-02-24", 2], // 1 mês e 15 dias
  ])("férias contam do dia da admissão: até %s", (demissao, avos) => {
    expect(calcularMesesFeriasProporcionais("2026-01-10", demissao)).toBe(avos);
  });

  test.each([
    ["2026-01-01", 30],
    ["2025-01-01", 33],
    ["2000-01-01", 90],
  ])("aviso de quem entrou em %s", (admissao, dias) => {
    expect(calcularDiasAvisoPrevio(admissao, "2026-06-30")).toBe(dias);
  });

  it("13º do aviso avança pelo ano seguinte", () => {
    const r = calc({ dataDemissao: "2026-12-20" });
    expect(r.avosDecimoTerceiro).toBe(13);
    expect(r.avosDecimoTerceiroAviso).toBe(1);
  });

  test.each([
    ["2026-01-05", "2026-01-14", 10],
    ["2024-03-01", "2026-02-28", 30],
    ["2024-03-01", "2026-07-31", 30],
    ["2024-03-01", "2026-07-15", 15],
  ])("saldo de salário de %s a %s", (dataAdmissao, dataDemissao, dias) => {
    expect(calc({ dataAdmissao, dataDemissao }).diasSaldoSalario).toBe(dias);
  });
});

describe("sem justa causa", () => {
  it("fecha o cálculo completo", () => {
    // 2 anos completos: aviso de 36 dias, projetado até 05/08/2026
    expect(calc()).toMatchObject({
      saldoSalario: 3000,
      avisoIndenizado: 3600,
      avosDecimoTerceiro: 7,
      decimoTerceiro: 1750,
      avosFerias: 5,
      feriasProporcionais: 1250,
      umTercoFeriasProporcionais: 416.67,
      totalVerbas: 10016.67,
      inssSobreSaldoSalario: 248.6,
      inssSobre13: 133.19,
      irrfSobreSalario: 0,
      irrfSobre13: 0,
      totalLiquido: 9634.88,
      // base da multa: 10.000 + 8% de (3.000 + 1.750); aviso fica de fora
      multaFgts: 4152,
      fgtsRescisao: 668,
      fgtsTotal: 14820,
      totalFgtsSaque: 14820,
    });
  });

  it("inclui a média de variáveis no 13º, nas férias e no aviso, não no saldo", () => {
    const r = calc({ mediaVariaveis: "60000" });
    expect(r.saldoSalario).toBe(3000);
    expect(r.avisoIndenizado).toBe(4320);
    expect(r.decimoTerceiro).toBe(2100);
    expect(r.feriasProporcionais).toBe(1500);
  });

  it("abate o 13º já adiantado do líquido", () => {
    expect(calc({ adiantamento13: "100000" }).totalLiquido).toBe(8634.88);
  });

  it("libera só a multa no saque-aniversário", () => {
    expect(calc({ saqueAniversario: true }).totalFgtsSaque).toBe(4152);
  });
});

describe("outros motivos", () => {
  it("acordo: metade do aviso, multa de 20% e saque de 80%", () => {
    const r = calc({ motivoRescisao: MotivoRescisao.ACORDO });
    expect(r.diasAvisoPago).toBe(18);
    expect(r.avisoIndenizado).toBe(1800);
    expect(r.avosDecimoTerceiro).toBe(7);
    expect(r.multaFgts).toBe(2076);
    expect(r.fgtsTotal).toBe(12600);
    expect(r.totalFgtsSaque).toBe(10080);
  });

  it("pedido de demissão: sem multa nem saque, com desconto do aviso não cumprido", () => {
    const r = calc({
      motivoRescisao: MotivoRescisao.PEDIDO_DEMISSAO,
      avisoNaoCumprido: true,
    });
    expect(r).toMatchObject({
      avisoIndenizado: 0,
      avosDecimoTerceiro: 6,
      descontoAviso: 3000,
      multaFgts: 0,
      totalFgtsSaque: 0,
    });
  });

  it("justa causa: só saldo e férias vencidas", () => {
    const r = calc({
      motivoRescisao: MotivoRescisao.DEMISSAO_COM_JUSTA_CAUSA,
      temFeriasVencidas: true,
      feriasPeriodosVencidos: [{ id: "a", anoInicio: 2025 }],
    });
    expect(r.totalVerbas).toBe(7000);
    expect(r.totalFgtsSaque).toBe(0);
  });
});

describe("férias vencidas", () => {
  const vencidas = (...anos: number[]) =>
    calc({
      temFeriasVencidas: true,
      feriasPeriodosVencidos: anos.map((anoInicio, i) => ({ id: `${i}`, anoInicio })),
    });

  it("paga em dobro só depois do período concessivo", () => {
    expect(vencidas(2025).feriasVencidas).toBe(3000);
    expect(vencidas(2024).feriasVencidas).toBe(6000);
    expect(vencidas(2024).umTercoFeriasVencidas).toBe(2000);
  });

  it("ignora período vazio, repetido ou incompleto", () => {
    expect(vencidas(0, 2025, 2025, 2026).feriasVencidas).toBe(3000);
  });
});

describe("FGTS estimado", () => {
  it("proporcionaliza o mês de admissão", () => {
    // 16 a 31/01 = 16 dias + fevereiro inteiro
    const r = calc({
      dataAdmissao: "2026-01-16",
      dataDemissao: "2026-03-10",
      saldoFgts: "",
    });
    expect(r.saldoFgts).toBe(368);
    expect(r.fgtsEstimado).toBe(true);
  });

  it("soma 13º de anos anteriores e 1/3 das férias gozadas", () => {
    // 12 salários + 13º + 1/3 de férias
    const r = calc({
      dataAdmissao: "2025-01-01",
      dataDemissao: "2026-01-31",
      saldoFgts: "",
    });
    expect(r.saldoFgts).toBe(3200);
  });
});

it("recusa dados inválidos e avisa quando a tabela não cobre o ano", () => {
  expect(calcularRescisao(form({ dataDemissao: "2020-01-01" }))).toBeNull();
  expect(calcularRescisao(form({ ultimoSalario: "" }))).toBeNull();
  expect(calc({ dataDemissao: "2027-01-15" }).observacoes.join()).toContain("2027");
});
