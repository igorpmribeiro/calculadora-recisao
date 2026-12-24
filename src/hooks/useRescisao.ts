import { useMemo, useState } from "react";
import { FormData, MotivoRescisao, Resultado } from "../types/Resultado";
import { calcularRescisao, listarPeriodosAquisitivosVencidos } from "../utils/rescisao";

export type CampoMoeda =
  | "ultimoSalario"
  | "mediaVariaveis"
  | "adiantamento13"
  | "saldoFgts";

/** Respostas da tela. Dinheiro é guardado como texto, em centavos. */
export interface Campos extends Record<CampoMoeda, string> {
  motivo: MotivoRescisao | "";
  dataAdmissao: string;
  dataDemissao: string;
  avisoEmpresa: "" | "indenizado" | "trabalhado";
  avisoPedido: "" | "cumprido" | "descontado";
  /** Ano de início de cada período aquisitivo ainda não gozado. */
  feriasPendentes: number[];
  /** Resposta explícita, para as férias não passarem em branco. */
  tirouTodasFerias: boolean;
  tirouFeriasAtuais: boolean;
  dependentes: string;
  saqueAniversario: boolean;
}

export type CampoObrigatorio =
  | "motivo"
  | "dataAdmissao"
  | "dataDemissao"
  | "ultimoSalario"
  | "aviso"
  | "ferias";

export const NOME_CAMPO: Record<CampoObrigatorio, string> = {
  motivo: "motivo da saída",
  dataAdmissao: "data de admissão",
  dataDemissao: "último dia",
  ultimoSalario: "salário",
  aviso: "aviso prévio",
  ferias: "férias",
};

const INICIAL: Campos = {
  motivo: "",
  dataAdmissao: "",
  dataDemissao: "",
  ultimoSalario: "",
  mediaVariaveis: "",
  adiantamento13: "",
  saldoFgts: "",
  avisoEmpresa: "",
  avisoPedido: "",
  feriasPendentes: [],
  tirouTodasFerias: false,
  tirouFeriasAtuais: false,
  dependentes: "",
  saqueAniversario: false,
};

/** Enquanto o ano é digitado, o navegador envia datas como 0002-03-01. */
export const dataPlausivel = (data: string) =>
  data >= "1950-01-01" && data <= "2099-12-31";

/** Anos de início dos períodos completos, do mais recente ao mais antigo. */
export const periodosDeFerias = ({ dataAdmissao, dataDemissao }: Campos) =>
  dataPlausivel(dataAdmissao) && dataPlausivel(dataDemissao)
    ? listarPeriodosAquisitivosVencidos(dataAdmissao, dataDemissao).reverse()
    : [];

export type Erros = Partial<Record<CampoObrigatorio, string>>;

export const validar = (c: Campos): Erros => {
  const erros: Erros = {};
  if (!c.motivo) erros.motivo = "Escolha como o contrato terminou.";
  for (const campo of ["dataAdmissao", "dataDemissao"] as const) {
    if (!c[campo]) {
      erros[campo] =
        campo === "dataAdmissao"
          ? "Informe a data de admissão. Ela está na carteira de trabalho."
          : "Informe o último dia.";
    } else if (!dataPlausivel(c[campo])) {
      erros[campo] = "Confira o ano: use quatro números, como 2026.";
    }
  }
  if (!erros.dataAdmissao && !erros.dataDemissao && c.dataDemissao < c.dataAdmissao) {
    erros.dataDemissao = "O último dia está antes da admissão. Confira as duas datas.";
  }
  if (!c.ultimoSalario) erros.ultimoSalario = "Informe o salário bruto do contracheque.";
  const pedido = c.motivo === MotivoRescisao.PEDIDO_DEMISSAO;
  const justaCausa = c.motivo === MotivoRescisao.DEMISSAO_COM_JUSTA_CAUSA;
  if (!justaCausa && !(pedido ? c.avisoPedido : c.avisoEmpresa)) {
    erros.aviso = "Escolha uma opção: o aviso muda bastante o valor.";
  }
  const periodos = periodosDeFerias(c);
  if (periodos.length > 0 && !c.tirouTodasFerias && !periodos.some((ano) => c.feriasPendentes.includes(ano))) {
    erros.ferias = "Marque os períodos que faltam ou “Tirei todas”.";
  }
  return erros;
};

/** Se as datas mudam os períodos de férias, a resposta anterior deixa de valer. */
export const alterar = <K extends keyof Campos>(
  atual: Campos,
  campo: K,
  valor: Campos[K]
): Campos => {
  const novo = { ...atual, [campo]: valor };
  const periodos = periodosDeFerias(novo);
  if (periodos.join() === periodosDeFerias(atual).join()) return novo;
  return {
    ...novo,
    tirouTodasFerias: false,
    feriasPendentes: novo.feriasPendentes.filter((ano) => periodos.includes(ano)),
  };
};

const paraCalculo = (c: Campos, motivo: MotivoRescisao): FormData => ({
  dataAdmissao: c.dataAdmissao,
  dataDemissao: c.dataDemissao,
  ultimoSalario: c.ultimoSalario,
  mediaVariaveis: c.mediaVariaveis,
  dependentes: c.dependentes,
  motivoRescisao: motivo,
  avisoPrevioIndenizado: c.avisoEmpresa === "indenizado",
  avisoNaoCumprido: c.avisoPedido === "descontado",
  temFeriasVencidas: c.feriasPendentes.length > 0,
  feriasPeriodosVencidos: c.feriasPendentes.map((ano) => ({
    id: String(ano),
    anoInicio: ano,
  })),
  incluirFeriasProporcionais: !c.tirouFeriasAtuais,
  adiantamento13: c.adiantamento13,
  saldoFgts: c.saldoFgts,
  saqueAniversario: c.saqueAniversario,
});

export function useRescisao() {
  const [campos, setCampos] = useState<Campos>(INICIAL);
  const [tentou, setTentou] = useState(false);
  /** Respostas de antes de limpar, para poder desfazer. */
  const [apagados, setApagados] = useState<Campos | null>(null);

  const erros = useMemo(() => validar(campos), [campos]);
  const resultado = useMemo<Resultado | null>(
    () =>
      campos.motivo && Object.keys(erros).length === 0
        ? calcularRescisao(paraCalculo(campos, campos.motivo))
        : null,
    [campos, erros]
  );

  const mudar = <K extends keyof Campos>(campo: K, valor: Campos[K]) => {
    setApagados(null);
    setCampos((atual) => alterar(atual, campo, valor));
  };

  /** Zero vira vazio, para o campo poder ser limpo. */
  const mudarMoeda = (campo: CampoMoeda, texto: string) => {
    const centavos = Number(texto.replace(/\D/g, "").slice(0, 11));
    mudar(campo, centavos ? String(centavos) : "");
  };

  const recomecar = () => {
    setApagados(campos);
    setCampos(INICIAL);
    setTentou(false);
  };

  const desfazer = () => {
    if (apagados) setCampos(apagados);
    setApagados(null);
  };

  // Campo vazio só vira erro depois do envio; datas trocadas aparecem na hora
  const errosVisiveis: Erros = tentou
    ? erros
    : campos.dataDemissao && dataPlausivel(campos.dataDemissao)
    ? { dataDemissao: erros.dataDemissao }
    : {};

  return {
    campos,
    erros,
    errosVisiveis,
    resultado,
    mudar,
    mudarMoeda,
    vazio: campos === INICIAL,
    recomecar,
    desfazer: apagados ? desfazer : null,
    marcarTentativa: () => setTentou(true),
  };
}

export type Rescisao = ReturnType<typeof useRescisao>;
