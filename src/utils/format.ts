export const formatCurrency = (value: number) =>
  value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export const formatCurrencyFromCents = (value: string) => {
  const number = value.replace(/\D/g, "");
  const amount = Number(number) / 100;
  return formatCurrency(amount);
};
