import { describe, expect, it } from "vitest";
import { MotivoRescisao } from "../types/Resultado";
import { alterar, Campos, validar } from "./useRescisao";

const campos = (dados: Partial<Campos> = {}): Campos => ({
  motivo: MotivoRescisao.DEMISSAO_SEM_JUSTA_CAUSA,
  dataAdmissao: "2026-01-05",
  dataDemissao: "2026-06-30",
  ultimoSalario: "300000",
  mediaVariaveis: "",
  adiantamento13: "",
  saldoFgts: "",
  avisoEmpresa: "indenizado",
  avisoPedido: "",
  feriasPendentes: [],
  tirouTodasFerias: false,
  tirouFeriasAtuais: false,
  dependentes: "",
  saqueAniversario: false,
  ...dados,
});
const erros = (dados?: Partial<Campos>) => Object.keys(validar(campos(dados)));

describe("alterar", () => {
  const longo = campos({ dataAdmissao: "2024-03-01", tirouTodasFerias: true });

  it("pergunta as férias de novo quando a data revela outros períodos", () => {
    const novo = alterar(longo, "dataAdmissao", "2014-03-01");
    expect(Object.keys(validar(novo))).toEqual(["ferias"]);
  });

  it("descarta período que saiu da lista e mantém os demais", () => {
    const marcado = { ...longo, tirouTodasFerias: false, feriasPendentes: [2024, 2025] };
    expect(alterar(marcado, "dataDemissao", "2025-12-31").feriasPendentes).toEqual([2024]);
  });

  it("mantém a resposta quando os períodos não mudam", () => {
    expect(alterar(longo, "ultimoSalario", "500000").tirouTodasFerias).toBe(true);
    expect(alterar(longo, "dataDemissao", "2026-07-15").tirouTodasFerias).toBe(true);
  });
});

describe("validar", () => {
  it("aceita as respostas completas", () => {
    expect(erros()).toEqual([]);
  });

  it("exige a resposta das férias só quando há período completo", () => {
    const longo = { dataAdmissao: "2024-03-01" };
    expect(erros(longo)).toEqual(["ferias"]);
    expect(erros({ ...longo, tirouTodasFerias: true })).toEqual([]);
    expect(erros({ ...longo, feriasPendentes: [2025] })).toEqual([]);
    // Período marcado antes de a data mudar não vale como resposta
    expect(erros({ ...longo, feriasPendentes: [2019] })).toEqual(["ferias"]);
  });

  it("pergunta o aviso conforme o motivo", () => {
    expect(erros({ motivo: MotivoRescisao.PEDIDO_DEMISSAO })).toEqual(["aviso"]);
    expect(
      erros({ motivo: MotivoRescisao.DEMISSAO_COM_JUSTA_CAUSA, avisoEmpresa: "" })
    ).toEqual([]);
  });

  it("recusa datas trocadas e ano incompleto", () => {
    expect(erros({ dataDemissao: "2025-01-01" })).toEqual(["dataDemissao"]);
    expect(erros({ dataAdmissao: "0002-01-05" })).toEqual(["dataAdmissao"]);
  });
});
