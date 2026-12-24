---
name: Conta da Rescisão
description: Calculadora de rescisão com a linguagem da sinalização de atendimento público
colors:
  sinal: "#ffc629"
  sinal-claro: "#ffe08a"
  petroleo: "#0a3b3a"
  petroleo-fundo: "#062b2a"
  petroleo-medio: "#3d5b59"
  petroleo-claro: "#c9dedb"
  fundo: "#eef5f3"
  branco: "#ffffff"
  linha: "#b5cbc8"
  borda: "#5b7b78"
  erro: "#a8201a"
typography:
  display:
    fontFamily: "Overpass Variable, Overpass Reserva, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 7.6vw, 3.5rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.03em"
  valor:
    fontFamily: "Overpass Variable, Overpass Reserva, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 10vw, 2.875rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  headline:
    fontFamily: "Overpass Variable, Overpass Reserva, Arial, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Overpass Variable, Overpass Reserva, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Overpass Variable, Overpass Reserva, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Overpass Variable, Overpass Reserva, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.625
  apoio:
    fontFamily: "Overpass Variable, Overpass Reserva, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.375
rounded:
  caixa: "5px"
  campo: "8px"
  filete: "9px"
  placa: "14px"
spacing:
  opcoes: "12px"
  campos: "20px"
  placa: "28px"
  perguntas: "40px"
  blocos: "48px"
  colunas: "64px"
  secoes-celular: "80px"
  secoes: "112px"
components:
  button-cheio:
    backgroundColor: "{colors.petroleo}"
    textColor: "{colors.branco}"
    rounded: "{rounded.campo}"
    padding: "8px 20px"
  button-cheio-hover:
    backgroundColor: "{colors.petroleo-fundo}"
  button-vazado:
    backgroundColor: "{colors.branco}"
    textColor: "{colors.petroleo}"
    rounded: "{rounded.campo}"
    padding: "8px 20px"
  button-vazado-hover:
    backgroundColor: "{colors.petroleo}"
    textColor: "{colors.branco}"
  button-sinal:
    backgroundColor: "{colors.sinal}"
    textColor: "{colors.petroleo-fundo}"
    rounded: "{rounded.campo}"
    padding: "8px 20px"
  button-sinal-hover:
    backgroundColor: "{colors.sinal-claro}"
  campo:
    backgroundColor: "{colors.branco}"
    textColor: "{colors.petroleo-fundo}"
    rounded: "{rounded.campo}"
    padding: "8px 12px"
  opcao:
    backgroundColor: "{colors.branco}"
    textColor: "{colors.petroleo-fundo}"
    rounded: "{rounded.campo}"
    padding: "12px 16px"
  opcao-marcada:
    backgroundColor: "{colors.petroleo}"
    textColor: "{colors.branco}"
  placa:
    backgroundColor: "{colors.petroleo}"
    textColor: "{colors.branco}"
    rounded: "{rounded.placa}"
    padding: "{spacing.placa}"
  cabeca-tabela:
    backgroundColor: "{colors.petroleo}"
    textColor: "{colors.branco}"
    rounded: "{rounded.campo}"
---

# Design System: Conta da Rescisão

## Overview

**Creative North Star: "A Placa do Balcão"**

O sistema fala como a sinalização de um atendimento público: campo amarelo, placas petróleo com filete interno amarelo e uma letra da família das placas de estrada. Tudo é grande, plano e direto, para ser lido no celular por quem está sob estresse.

A placa petróleo guarda a informação que importa. Quando a pessoa marca uma opção, ela também vira placa. O restante é papel de trabalho: fundo frio, réguas finas, números alinhados e texto corrido.

A identidade é própria e independente do escritório indicado, que aparece em um bloco amarelo próprio, sem a placa petróleo, que é só do resultado.

**Key Characteristics:**
- Amarelo e petróleo em blocos chapados, sobre fundo branco-esverdeado frio.
- Uma só família, Overpass, com hierarquia por peso e tamanho.
- Filete amarelo interno como assinatura.
- Contornos de 2px nos controles e réguas finas nas tabelas.
- Superfícies planas e movimento curto.

## Colors

Duas cores de sinalização fazem o trabalho; os neutros são todos puxados para o petróleo.

### Primary
- **Petróleo de Placa** (petroleo): placas, opções marcadas, botão principal, cabeças de tabela, foco e réguas de total.
- **Petróleo Profundo** (petroleo-fundo): texto corrido, rodapé e hover do botão cheio.

### Secondary
- **Amarelo Sinal** (sinal): faixa do topo, filete, valor em destaque, marcadores e botão da barra inferior.
- **Amarelo Claro** (sinal-claro): só o hover do botão amarelo.

### Tertiary
- **Vermelho de Erro** (erro): contorno e mensagem de campo inválido.

### Neutral
- **Branco-Esverdeado Frio** (fundo): fundo da página.
- **Branco** (branco): interior de campos, opções e blocos contornados; texto sobre petróleo.
- **Petróleo Médio** (petroleo-medio): ajudas, notas e detalhes sobre fundo claro; divisória dentro da placa.
- **Petróleo Claro** (petroleo-claro): texto de apoio sobre petróleo.
- **Régua** (linha): divisórias de tabelas e listas.
- **Contorno** (borda): borda de controles em repouso.

### Named Rules
**A Regra do Amarelo.** O amarelo é campo de fundo com texto petróleo, ou sinal sobre petróleo. Nunca é texto sobre fundo claro.

**A Regra do Vermelho.** Vermelho significa erro de preenchimento. Descontos usam o sinal de menos, na cor do texto.

## Typography

**Display Font:** Overpass Variable (com Overpass Reserva, Arial)
**Body Font:** Overpass Variable (com Overpass Reserva, Arial)

**Character:** Letra de placa rodoviária, aberta e robusta. O arquivo é servido pelo próprio site, e a reserva é uma Arial ajustada às medidas da Overpass para o texto não se deslocar.

### Hierarchy
- **Display** (900, clamp(1.5rem, 7.6vw, 3.5rem), 1): título da página, na faixa amarela.
- **Valor** (900, clamp(2.25rem, 10vw, 2.875rem), 1): valor líquido na placa, com algarismos tabulares.
- **Headline** (800, 2.25rem; 1.875rem no celular e na conta, 1.1): títulos de seção.
- **Title** (800, 1.5rem, 1.25): perguntas do formulário. Subtítulos, legendas de tabela e títulos do rodapé usam 1.25rem.
- **Body** (400, 1.0625rem, 1.625): texto corrido, com no máximo 68ch.
- **Label** (700, 1.0625rem): rótulos de campo e botões. Nomes de opção e perguntas frequentes usam 1.125rem.
- **Apoio** (400, 1rem, 1.375): ajudas, notas e detalhes de cálculo.

### Named Rules
**A Regra da Família Única.** Overpass em tudo. A hierarquia vem do peso (400, 700, 800, 900) e do tamanho.

**A Regra dos Algarismos.** Valores em tabela, placa e barra usam algarismos tabulares. Nas tabelas, ficam à direita e em negrito.

## Layout

O contêiner tem no máximo 72rem, com margens laterais de 16px, 24px a partir de 640px e 32px a partir de 1024px.

A partir de 1024px, a calculadora usa duas colunas: conteúdo flexível e placa de 22rem, com 64px entre elas. A placa sobe 176px sobre a faixa amarela e acompanha a rolagem a 24px do topo. Abaixo disso, a placa vem depois do formulário, e uma barra inferior fixa mostra o que falta ou o valor até ela entrar na tela.

Opções e campos passam de uma para duas colunas em 640px. O ritmo é de 12px entre opções, 20px entre campos, 40px entre perguntas, 48px entre blocos da calculadora e 112px entre seções (80px no celular).

As tabelas mantêm todas as colunas no celular, sem rolagem lateral. Na impressão, saem navegação, formulário e guia; a placa vira contorno preto sobre branco.

## Elevation & Depth

O sistema é plano, sem sombras projetadas. A profundidade vem do contraste entre petróleo, amarelo e fundo claro, e da placa que avança sobre a faixa. As sombras existentes são técnicas: desenham o filete interno da opção marcada e cobrem a emenda entre células.

### Named Rules
**A Regra do Plano.** Destaque se faz com preenchimento, contorno ou filete, sem sombra projetada.

## Shapes

Os cantos são de placa metálica: 14px em placas e blocos contornados, 8px em campos, botões, opções e cabeças de tabela, 5px na caixa de seleção. Radios são círculos.

Controles têm contorno de 2px. O filete da placa também tem 2px, fica a 7px da borda e tem raio de 9px, para acompanhar a curva externa.

### Named Rules
**A Regra do Filete.** O filete amarelo é interno e só existe sobre petróleo. Ele marca a placa do valor e a opção escolhida.

## Components

### Buttons
Firmes e legíveis, com altura mínima de 48px (56px no fim do formulário).
- **Shape:** cantos de 8px e borda de 2px.
- **Cheio:** petróleo com texto branco; é a ação principal. No hover, petróleo profundo.
- **Vazado:** branco com contorno e texto petróleo; ações secundárias. No hover, preenche de petróleo.
- **Sinal:** amarelo com texto petróleo profundo, para uso sobre petróleo. No hover, amarelo claro.
- **Focus:** contorno de 3px, afastado 3px; petróleo sobre claro e amarelo sobre petróleo. Cores mudam em 150ms.

### Cards / Containers
- **Corner Style:** 14px.
- **Background:** branco com contorno de 2px. O bloco recolhível usa a cor de contorno, e o do escritório indicado é amarelo sinal, sem contorno.
- **Shadow Strategy:** nenhuma.

### Inputs / Fields
- **Style:** rótulo em negrito acima, campo branco de 48px, contorno de 2px e texto de 1.125rem. A ajuda fica abaixo.
- **Hover / Focus:** contorno petróleo no hover; anel de foco padrão.
- **Error:** contorno vermelho e mensagem em texto (600) abaixo da ajuda.
- **Marcadores:** radio e caixa de 24px, petróleo com ponto ou visto amarelo quando marcados. Em cores forçadas, voltam ao desenho do sistema.

### Navigation
Links em negrito sobre a faixa amarela, com sublinhado no hover e altura mínima de 44px. Os links aparecem aos poucos conforme a largura; no celular fica só "Dúvidas", e o rodapé repete a lista completa.

### Placa do Valor
Petróleo com filete amarelo. Antes do cálculo, lista o que falta; depois, mostra o líquido em amarelo, o FGTS e a soma. O resultado se revela da esquerda para a direita em 420ms, somente quando a pessoa não pede movimento reduzido.

### Opção em Placa
Radio, nome em negrito e explicação curta em um alvo de pelo menos 68px. Marcada, preenche de petróleo e ganha o filete.

### Tabelas
Cabeça petróleo com cantos de 8px nas tabelas de referência, réguas de 1px entre linhas e régua petróleo de 2px no total. A conta traz o cálculo sob cada item.

### Perguntas Recolhíveis
Linhas separadas por réguas, com pergunta em negrito e seta de traço que gira em 200ms.

### Procedência das imagens
A logo é um escudo petróleo com uma calculadora amarela e o nome na fonte Outfit (400 e 700), convertido em curvas. As imagens originais, geradas por IA, estão em `marca/`; `public/logo.svg`, `public/logo-negativa.svg` (para fundo petróleo) e `public/favicon.svg` são o redesenho em vetor, e o favicon inverte as cores em navegador escuro. A Outfit só existe na logo: o texto do site é Overpass. `public/compartilhar.png` e `public/apple-touch-icon.png` foram renderizados a partir desses arquivos. `public/favicon.png` é o ícone anterior e não é mais referenciado.

## Do's and Don'ts

### Do:
- **Do** usar a placa petróleo com filete para o valor e para a opção marcada.
- **Do** manter o texto sobre amarelo em petróleo profundo.
- **Do** trocar o anel de foco para amarelo sobre petróleo.
- **Do** manter alvos de toque de pelo menos 44px na navegação e 48px nos botões e campos.
- **Do** escrever o erro em texto, junto do campo, além do contorno vermelho.
- **Do** apresentar o escritório indicado em bloco amarelo sinal, com título em pergunta e botão petróleo cheio.

### Don't:
- **Don't** usar vermelho para descontos ou ênfase.
- **Don't** usar amarelo como texto sobre fundo claro.
- **Don't** aplicar sombra projetada em placas, blocos ou botões.
- **Don't** introduzir uma segunda família tipográfica.
- **Don't** esconder o resultado em modal; ele fica na placa e na conta da própria página.
