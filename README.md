# Conta da Rescisão

Estima as verbas de uma rescisão de contrato CLT, com as tabelas de INSS e IRRF de 2026.
O cálculo roda todo no navegador: nenhum dado é enviado a um servidor.

**Acesse:** https://calculadora-recisao.vercel.app

## O que ela calcula

| Verba | Sem justa causa | Acordo | Pedido de demissão | Justa causa |
|---|---|---|---|---|
| Saldo de salário | Sim | Sim | Sim | Sim |
| Aviso prévio indenizado | Integral | Metade | Não (pode ser descontado) | Não |
| 13º proporcional | Sim | Sim | Sim | Não |
| Férias proporcionais + 1/3 | Sim | Sim | Sim | Não |
| Férias vencidas + 1/3 | Sim | Sim | Sim | Sim |
| Multa do FGTS | 40% | 20% | Não | Não |
| Saque do FGTS | Total | Até 80% | Não | Não |

## Regras aplicadas

- **Aviso prévio:** 30 dias mais 3 por ano completo, até 90 (Lei 12.506/2011). O aviso indenizado conta para o 13º e as férias (CLT, art. 487, §1º).
- **13º:** 1/12 por mês do calendário com 15 dias ou mais (Lei 4.090/1962).
- **Férias proporcionais:** 1/12 por mês contado do dia da admissão, ou fração acima de 14 dias (CLT, art. 146).
- **Férias vencidas:** em dobro depois do período concessivo (CLT, art. 137).
- **INSS:** progressivo, sobre o saldo de salário e o 13º, em separado (Portaria MPS/MF nº 13/2026).
- **IRRF:** tabela progressiva com a redução da Lei 15.270/2025, também em separado para o 13º. Usa o que for melhor: deduções legais ou desconto simplificado.
- **Multa do FGTS:** não incide sobre o depósito do aviso indenizado (OJ 42, II, da SDI-1 do TST).

## Interpretações e limites

- No **acordo**, a lei não diz como projetar o aviso pago pela metade. A calculadora projeta só os dias pagos.
- Sem o saldo do extrato, o **FGTS é estimado** com a remuneração atual, sem juros nem saques.
- As tabelas seguem a data do desligamento. A Receita considera a data do pagamento, o que pode mudar o IRRF na virada do ano.
- Não trata contrato por prazo determinado, estabilidade, faltas, pensão alimentícia, convenção coletiva nem dias de aviso trabalhado acima de 30.

O resultado é uma simulação e não substitui a conferência do sindicato ou de um advogado.

## Como rodar

```bash
npm install
npm run dev     # desenvolvimento
npm test        # testes das regras de cálculo
npm run build   # produção, com o HTML já pronto para os buscadores
```

## Como atualizar as tabelas

Inclua a nova vigência em `src/utils/tabelas.ts` e ajuste `ANO_FINAL_TABELAS`. O cálculo escolhe a tabela pela data do desligamento.

```
src/
  utils/tabelas.ts     tabelas de INSS e IRRF por vigência
  utils/descontos.ts   cálculo de INSS e IRRF
  utils/datas.ts       contagem de meses, avos e dias
  utils/rescisao.ts    regras da rescisão
  site.ts              nome e endereço do site
  conteudo.ts          textos, dúvidas e link do escritório
  hooks/               respostas e validação do formulário
  components/          interface
scripts/prerender.mjs  grava o HTML pronto no build
marca/                 imagens originais da logo
```

## Tecnologias

React, TypeScript, Vite, Tailwind CSS e Vitest.
