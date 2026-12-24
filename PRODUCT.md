# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Trabalhador CLT que foi ou vai ser desligado e quer saber quanto deve receber, quase sempre no celular e sob estresse. Secundário: pequena empresa conferindo valores.

## Product Purpose
Estimar a rescisão com as regras da CLT e as tabelas oficiais do ano, mostrando de onde sai cada valor. Sucesso: a pessoa chega ao valor líquido e entende a conta. Deve atrair visitas pela busca orgânica e levar quem tem dúvida ao contato com o escritório de advocacia indicado.

## Positioning
O resultado mostra a conta inteira: avos, dias, base legal, descontos e o que é pago pela empresa ou sacado na Caixa.

## Operating Context
Dados à mão: contracheque, carteira de trabalho digital, extrato do app FGTS. O resultado é comparado com o TRCT que a empresa entrega.

## Capabilities and Constraints
- Quatro motivos de desligamento; tabelas de INSS e IRRF de 2025 e 2026 (`src/utils/tabelas.ts`).
- O cálculo roda no navegador; os dados digitados não são enviados.
- React, Vite e Tailwind, publicado na Vercel. Endereço: https://calculadora-recisao.vercel.app
- É simulação: não substitui o cálculo da empresa, do sindicato ou de advogado.

## Brand Commitments
- Nome: Conta da Rescisão. Domínio escolhido: contadarescisao.com.br (ainda não ativo). Identidade própria, independente do escritório.
- Escritório indicado: Pellegrini Advocacia (https://pellegriniadvocacia.adv.br), que atende direito do trabalho. O CTA convida ao contato com o escritório e leva à seção oficial de contato do site dele. Texto claro e sem exagero, conforme as regras de publicidade da OAB: sem promessa de resultado, preço, gratuidade ou urgência.

## Evidence on Hand
Legislação citada e testes automatizados. Não existem depoimentos, número de usuários nem dados do escritório além do que está no site dele (área, sede em Belo Horizonte, atuação nacional); não inventar.

## Product Principles
1. O valor primeiro, a conta logo depois.
2. Pedir só o que muda o resultado.
3. Dizer o que é estimativa.
4. Falar como gente, com o termo legal ao lado.

## Accessibility & Inclusion
WCAG 2.2 AA; uso completo por teclado e leitor de tela; celular a partir de 320 px.
