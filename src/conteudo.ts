import { MotivoRescisao, Resultado } from "./types/Resultado";

export const ESCRITORIO = {
  nome: "Pellegrini Advocacia",
  url: "https://www.pellegriniadvocacia.adv.br/?utm_source=contadarescisao&utm_medium=calculadora",
  contato:
    "https://www.pellegriniadvocacia.adv.br/?utm_source=contadarescisao&utm_medium=calculadora#contact",
};

export const MOTIVOS: { valor: MotivoRescisao; nome: string; ajuda: string }[] = [
  {
    valor: MotivoRescisao.DEMISSAO_SEM_JUSTA_CAUSA,
    nome: "Fui demitido",
    ajuda: "Demissão sem justa causa",
  },
  {
    valor: MotivoRescisao.PEDIDO_DEMISSAO,
    nome: "Pedi demissão",
    ajuda: "A decisão de sair foi minha",
  },
  {
    valor: MotivoRescisao.ACORDO,
    nome: "Fizemos um acordo",
    ajuda: "Eu e a empresa combinamos a saída",
  },
  {
    valor: MotivoRescisao.DEMISSAO_COM_JUSTA_CAUSA,
    nome: "Justa causa",
    ajuda: "Demissão por falta grave",
  },
];

/** O que cada motivo muda, mostrado junto da conta. */
const RESUMO_MOTIVO: Record<MotivoRescisao, string> = {
  [MotivoRescisao.DEMISSAO_SEM_JUSTA_CAUSA]:
    "Na demissão sem justa causa, além das verbas abaixo, a empresa deposita a multa de 40% do FGTS e o saldo é liberado para saque.",
  [MotivoRescisao.PEDIDO_DEMISSAO]:
    "No pedido de demissão, não há multa do FGTS, e o saldo continua na sua conta, sem saque imediato.",
  [MotivoRescisao.ACORDO]:
    "No acordo, o aviso indenizado e a multa do FGTS caem pela metade, e o saque vai até 80% do saldo. Não há seguro-desemprego.",
  [MotivoRescisao.DEMISSAO_COM_JUSTA_CAUSA]:
    "Na justa causa, ficam só o saldo de salário e as férias vencidas. Não há 13º, férias proporcionais, multa nem saque do FGTS.",
};

export const resumoDoMotivo = (r: Resultado, saqueAniversario: boolean) =>
  saqueAniversario && r.percentualMulta > 0
    ? `Pelo motivo da saída, há multa de ${r.percentualMulta * 100}% do FGTS. Como você optou pelo saque-aniversário, só a multa pode ser sacada agora.`
    : RESUMO_MOTIVO[r.motivoRescisao];

export const DIREITOS: [verba: string, demitido: string, acordo: string, pedido: string, justaCausa: string][] = [
  ["Saldo de salário", "Sim", "Sim", "Sim", "Sim"],
  ["Aviso indenizado", "Inteiro", "Metade", "Não", "Não"],
  ["13º proporcional", "Sim", "Sim", "Sim", "Não"],
  ["Férias proporcionais + 1/3", "Sim", "Sim", "Sim", "Não"],
  ["Férias vencidas + 1/3", "Sim", "Sim", "Sim", "Sim"],
  ["Multa do FGTS", "40%", "20%", "Não", "Não"],
  ["Saque do FGTS", "Tudo¹", "Até 80%¹", "Não", "Não"],
  ["Seguro-desemprego", "Sim²", "Não", "Não", "Não"],
];

export const VERBAS: { nome: string; conta: string; texto: string }[] = [
  {
    nome: "Saldo de salário",
    conta: "salário ÷ 30 × dias trabalhados no mês",
    texto: "São os dias trabalhados no mês da saída. O mês inteiro vale 30 dias.",
  },
  {
    nome: "Aviso prévio",
    conta: "remuneração ÷ 30 × dias de aviso",
    texto:
      "São 30 dias, mais 3 por ano completo, até 90. Se a empresa dispensa você de trabalhar o aviso, ela paga esses dias, e eles contam para o 13º e as férias (Lei 12.506/2011 e CLT, art. 487).",
  },
  {
    nome: "13º proporcional",
    conta: "remuneração ÷ 12 × meses do ano",
    texto: "Conta cada mês em que você trabalhou 15 dias ou mais (Lei 4.090/1962).",
  },
  {
    nome: "Férias + 1/3",
    conta: "remuneração ÷ 12 × meses do período, mais um terço",
    texto:
      "Os meses são contados do dia da admissão. Férias vencidas são pagas em dobro quando a empresa perdeu o prazo para concedê-las (CLT, arts. 137 e 146).",
  },
  {
    nome: "Multa do FGTS",
    conta: "40% ou 20% dos depósitos do contrato",
    texto: "É de 40% na demissão sem justa causa e de 20% no acordo. A empresa deposita na sua conta do FGTS.",
  },
];

export const DUVIDAS: { pergunta: string; resposta: string }[] = [
  {
    pergunta: "Qual é o prazo para a empresa pagar a rescisão?",
    resposta:
      "São 10 dias corridos a partir do término do contrato, com aviso trabalhado ou indenizado (CLT, art. 477, § 6º). Se a empresa atrasar, a lei prevê multa no valor de um salário a seu favor, salvo quando o atraso for causado por você.",
  },
  {
    pergunta: "O que é aviso prévio indenizado?",
    resposta:
      "É quando a empresa encerra o contrato na hora, sem que você trabalhe o aviso. Ela paga os dias correspondentes: 30, mais 3 por ano completo de trabalho, até 90.",
  },
  {
    pergunta: "Como funciona a multa de 40% do FGTS?",
    resposta:
      "Na demissão sem justa causa, a empresa deposita 40% de tudo o que foi recolhido ao FGTS durante o contrato. No acordo entre as partes, a multa é de 20%. No pedido de demissão e na justa causa, não há multa.",
  },
  {
    pergunta: "Quem optou pelo saque-aniversário perde a multa do FGTS?",
    resposta:
      "Não. A multa continua sendo devida e pode ser sacada. O que fica retido é o saldo da conta, que segue o calendário do saque-aniversário.",
  },
  {
    pergunta: "Quem pede demissão recebe o quê?",
    resposta:
      "Saldo de salário, 13º proporcional, férias proporcionais e vencidas com um terço. Não recebe multa do FGTS nem seguro-desemprego. Se não cumprir o aviso, a empresa pode descontar até um salário.",
  },
  {
    pergunta: "Tenho direito ao seguro-desemprego?",
    resposta:
      "O seguro é para quem foi demitido sem justa causa. No primeiro pedido, é preciso ter recebido salário em pelo menos 12 dos últimos 18 meses; no segundo, em 9 dos últimos 12; nos seguintes, em cada um dos últimos 6 (Lei 7.998/1990, art. 3º). O pedido pode ser feito a partir do 7º dia após a rescisão. Há também um prazo final: confira no gov.br.",
  },
  {
    pergunta: "Por que o valor da empresa pode ser diferente do daqui?",
    resposta:
      "Convenção coletiva, faltas, horas extras, adicionais, adiantamentos, pensão e plano de saúde mudam a conta. Compare cada linha daqui com a linha correspondente do termo de rescisão (TRCT) que a empresa entrega.",
  },
];
