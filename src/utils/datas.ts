const DIA_MS = 24 * 60 * 60 * 1000;

/** Lê AAAA-MM-DD no fuso local (new Date("AAAA-MM-DD") leria em UTC). */
export const parseDate = (value: string): Date | null => {
  const [ano, mes, dia] = value.split("-").map(Number);
  if (!ano || !mes || !dia) return null;
  return new Date(ano, mes - 1, dia);
};

export const addDays = (data: Date, dias: number) =>
  new Date(data.getFullYear(), data.getMonth(), data.getDate() + dias);

/** Soma meses; se o dia não existir no mês de destino, usa o último dia. */
export const addMonths = (data: Date, meses: number) => {
  const ultimoDia = new Date(
    data.getFullYear(),
    data.getMonth() + meses + 1,
    0
  ).getDate();
  return new Date(
    data.getFullYear(),
    data.getMonth() + meses,
    Math.min(data.getDate(), ultimoDia)
  );
};

/** Dias entre as datas, com `fim` exclusivo. */
export const diffDias = (inicio: Date, fim: Date) =>
  Math.round(
    (Date.UTC(fim.getFullYear(), fim.getMonth(), fim.getDate()) -
      Date.UTC(inicio.getFullYear(), inicio.getMonth(), inicio.getDate())) /
      DIA_MS
  );

/** Meses completos entre as datas, com `fim` exclusivo. */
export const mesesCompletos = (inicio: Date, fim: Date) => {
  let meses = 0;
  while (addMonths(inicio, meses + 1) <= fim) meses += 1;
  return meses;
};

/** Meses do calendário com 15 dias ou mais (Lei 4.090/1962), `fim` exclusivo. */
export const mesesCivisCom15Dias = (inicio: Date, fim: Date) => {
  let avos = 0;
  let mes = new Date(inicio.getFullYear(), inicio.getMonth(), 1);
  while (mes < fim) {
    const proximo = new Date(mes.getFullYear(), mes.getMonth() + 1, 1);
    const de = inicio > mes ? inicio : mes;
    const ate = fim < proximo ? fim : proximo;
    if (diffDias(de, ate) >= 15) avos += 1;
    mes = proximo;
  }
  return avos;
};

/**
 * Dias a pagar no mês de `fim` (exclusivo), pela regra do mês comercial:
 * mês inteiro vale 30 dias.
 */
export const diasComerciaisNoMes = (inicio: Date, fim: Date) => {
  const ultimoDia = addDays(fim, -1);
  const primeiro = new Date(ultimoDia.getFullYear(), ultimoDia.getMonth(), 1);
  const proximo = new Date(ultimoDia.getFullYear(), ultimoDia.getMonth() + 1, 1);
  if (inicio <= primeiro && fim >= proximo) return 30;
  return Math.min(30, diffDias(inicio > primeiro ? inicio : primeiro, fim));
};

/** DD/MM/AAAA, sem depender do idioma do navegador. */
export const formatarData = (data: Date) =>
  [data.getDate(), data.getMonth() + 1, data.getFullYear()]
    .map((parte) => String(parte).padStart(2, "0"))
    .join("/");
