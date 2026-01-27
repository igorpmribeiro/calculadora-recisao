export const calculateINSS = (salarioBruto: number): number => {
  if (salarioBruto <= 0) return 0;

  // Tabela INSS 2025/2026 (Estimativa baseada na progressão salarial)
  const TETO_INSS = 8157.41;
  const faixas = [
    { limite: 1518.00, aliquota: 0.075 },
    { limite: 2793.88, aliquota: 0.09 },
    { limite: 4190.83, aliquota: 0.12 },
    { limite: 8157.41, aliquota: 0.14 },
  ];

  let descontoINSS = 0;
  const valorRestante = Math.min(salarioBruto, TETO_INSS);

  // Faixa 1
  if (valorRestante > 0) {
    const baseFaixa = Math.min(valorRestante, faixas[0].limite);
    descontoINSS += baseFaixa * faixas[0].aliquota;
    // Não subtraímos do valorRestante pois o cálculo é progressivo sobre *fatias*
    // Mas para facilitar a lógica de "fatias":
  }

  // Refazendo lógica de fatias para ser mais exato:
  let imposto = 0;
  let salarioParaCalculo = Math.min(salarioBruto, TETO_INSS);

  // 1ª Faixa
  const faixa1 = Math.min(salarioParaCalculo, faixas[0].limite);
  imposto += faixa1 * faixas[0].aliquota;
  salarioParaCalculo -= faixa1;

  // 2ª Faixa
  if (salarioParaCalculo > 0) {
    const faixa2range = faixas[1].limite - faixas[0].limite;
    const faixa2 = Math.min(salarioParaCalculo, faixa2range);
    imposto += faixa2 * faixas[1].aliquota;
    salarioParaCalculo -= faixa2;
  }

  // 3ª Faixa
  if (salarioParaCalculo > 0) {
    const faixa3range = faixas[2].limite - faixas[1].limite;
    const faixa3 = Math.min(salarioParaCalculo, faixa3range);
    imposto += faixa3 * faixas[2].aliquota;
    salarioParaCalculo -= faixa3;
  }

  // 4ª Faixa
  if (salarioParaCalculo > 0) {
    // Como já limitamos ao Teto no início, o que sobrar é tudo da 4ª faixa
    imposto += salarioParaCalculo * faixas[3].aliquota;
  }

  return Number(imposto.toFixed(2));
};

export const calculateIRRF = (baseCalculo: number, salarioBruto?: number): number => {
  if (baseCalculo <= 0) return 0;

  // Dedução por dependente seria R$ 189,59, mas não temos input para dependentes por enquanto.
  // Assumindo 0 dependentes.
  // Desconto Simplificado: R$ 607,20 (se for mais vantajoso que as deduções legais) - opcional.

  // Tabela IRRF 2026 - Tabela Tradicional
  const faixas = [
    { limite: 2428.80, aliquota: 0, deducao: 0 },
    { limite: 2826.65, aliquota: 0.075, deducao: 182.16 },
    { limite: 3751.05, aliquota: 0.15, deducao: 394.16 },
    { limite: 4664.68, aliquota: 0.225, deducao: 675.49 },
    { limite: Infinity, aliquota: 0.275, deducao: 908.73 },
  ];

  let faixaEncontrada = faixas[0];

  for (const faixa of faixas) {
    if (baseCalculo <= faixa.limite) {
      faixaEncontrada = faixa;
      break;
    }
    // Se for maior que todas (ultimo loop), pega a última (Infinity)
    if (faixa.limite === Infinity) {
      faixaEncontrada = faixa;
    }
  }

  let imposto = (baseCalculo * faixaEncontrada.aliquota) - faixaEncontrada.deducao;
  imposto = Math.max(0, imposto);

  // Nova regra 2026: Redução para rendas até 7.350
  if (salarioBruto && salarioBruto > 0) {
    if (salarioBruto <= 5000.00) {
       // Isenção total para quem ganha até R$ 5 mil
       imposto = 0;
    } else if (salarioBruto <= 7350.00) {
       // Redução gradual
       const reducao = 978.62 - (0.133145 * salarioBruto);
       imposto = Math.max(0, imposto - reducao);
    }
  }

  return Number(imposto.toFixed(2));
};
