---
name: soupelvi
description: Landing do sistema de gestão do fisioterapeuta pélvico, em ameixa acolhedora.
colors:
  ameixa: "#653B69"
  ameixa-profunda: "#4E2C51"
  ameixa-suave: "#F4EBF5"
  ameixa-nevoa: "#F0E6F0"
  ameixa-noite: "#211222"
  traco-caneta: "#EFAFF4"
  papel: "#FAF9FA"
  cartao: "#FFFFFF"
  tinta: "#1E151F"
  tinta-suave: "#54454E"
  linha: "#E2DFE2"
  alerta: "#DC2626"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Plus Jakarta Sans, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Plus Jakarta Sans, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    letterSpacing: "0.12em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "14px"
  button: "12px"
  card: "16px"
  pill: "9999px"
spacing:
  section-mobile: "72px"
  section-desktop: "96px"
  gutter: "24px"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.ameixa}"
    textColor: "{colors.cartao}"
    rounded: "{rounded.button}"
    height: "48px"
    padding: "0 24px"
  card:
    backgroundColor: "{colors.cartao}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.card}"
    padding: "24px"
  chip-promo:
    backgroundColor: "{colors.ameixa-noite}"
    textColor: "{colors.cartao}"
    rounded: "{rounded.pill}"
    padding: "6px 16px"
---

# Design System: soupelvi

## Overview

**Creative North Star: "O Caderno Reescrito"**

A página conta uma troca: o caderno e a planilha são riscados à caneta e o sistema ocupa o lugar. A ameixa é a cor da marca e do cuidado: escura e viva no hero, calma e clara no resto. O tom é de colega para colega, nunca de software corporativo. Tudo que é prova vem do produto real, em telas com dados fictícios.

A densidade é arejada: uma ideia por seção, texto curto, tela do produto como argumento. O movimento acontece uma vez, na entrada (o risco à caneta, o sistema subindo, os cartões flutuando), e depois a página fica quieta.

**Key Characteristics:**
- Ameixa como única cor de marca; neutros levemente arroxeados, nunca cinza puro.
- Hero escuro com luz borrada em ameixa; corpo claro e papel.
- Telas reais do produto no lugar de ilustrações.
- Risco à caneta como assinatura gráfica.
- Cantos generosos e sombras tingidas de ameixa.

## Colors

Uma família de ameixa sobre papel branco-arroxeado. O resto é neutro.

### Primary
- **Ameixa Pelvi** (#653B69): botão principal, links de ênfase, eyebrows, ícones em disco e anel de foco. Cor de marca e de ação.
- **Ameixa Profunda** (#4E2C51): estado escuro da ameixa e blocos sólidos.
- **Traço de Caneta** (#EFAFF4): só o risco à caneta no hero escuro.

### Secondary
- **Ameixa Suave** (#F4EBF5) e **Névoa de Ameixa** (#F0E6F0): fundo de realces, chips e superfícies de acento.

### Neutral
- **Papel** (#FAF9FA): fundo da página.
- **Cartão** (#FFFFFF): cartões e campos.
- **Tinta** (#1E151F): texto principal.
- **Tinta Suave** (#54454E): texto de apoio e títulos secundários em 60% de ameixa.
- **Linha** (#E2DFE2): bordas e divisores.
- **Ameixa Noite** (#211222): fundo do hero e do rodapé escuro.
- **Alerta** (#DC2626): erros de formulário.

### Named Rules
**The Ameixa-Only Rule.** Ameixa é a única cor de marca. Verde, âmbar e azul existem só como estado semântico dentro das telas do produto.

**The Tinted-Neutral Rule.** Nenhum cinza puro: todo neutro carrega matiz 290 a 296.

## Typography

**Display Font:** Plus Jakarta Sans (com Inter, sans-serif)
**Body Font:** Inter (com system-ui, sans-serif)

**Character:** Jakarta dá títulos redondos e humanos; Inter mantém o texto corrido neutro e legível. Títulos usam `text-wrap: balance`, parágrafos `pretty`.

### Hierarchy
- **Display** (600, 2.75rem no desktop, 1.15): título de seção (`h2`); o `h1` do hero é maior e branco.
- **Headline** (600, 2.25rem, 1.15): título de seção em tablet.
- **Title** (600, 1.25rem, 1.3): títulos de cartão e item.
- **Body** (400, 1.125rem, 1.625): texto de apoio em `text-muted-foreground`; linhas de até cerca de 65ch.
- **Label** (600, 0.875rem): selo curto, como "Em breve" ao lado de um título. Sem rótulo em maiúsculas acima de títulos.

### Named Rules
**The Second-Line Rule.** A segunda linha em ameixa a 60% aparece em um único título, o do recurso que decide a troca (Prontuário). Em todos os outros, o título é de uma cor só.

## Layout

Contêiner de 1200px, margens de 24px no celular, 64px por lado em tablet e 48px no desktop. Seções empilhadas em ritmo de 72px (96px no desktop), uma ideia por seção. Cada seção de recurso tem sua própria composição: Prontuário em 12 colunas com texto em 5 e tela em 7; Rotina invertida (tela à esquerda); Financeiro compacto e centralizado; Segurança com uma faixa escura e linhas de texto ao lado. Fundos alternam papel, `muted` a 60% e ameixa suave. O hero cabe em um título de uma linha no desktop (`max-w-5xl`) com a tela do produto já visível na primeira tela. O cabeçalho é fixo, de 64px. Abaixo de 1024px o conteúdo cresce sem cortar. O hero se sobrepõe à seção seguinte em 6rem.

## Elevation & Depth

Híbrido: superfícies claras ficam planas com borda e sombra suave tingida de ameixa; o hero escuro ganha profundidade por luz.

### Shadow Vocabulary
- **Soft** (`0 10px 30px -12px hsl(296 28% 32% / 0.18)`): telas do produto e destaques sobre fundo claro.
- **Card** (`0 4px 16px -8px hsl(290 18% 10% / 0.08)`): cartões de passo e lista.
- **Hero Glow** (`0 0 0 1px hsl(296 28% 60% / 0.15), 0 30px 120px -20px hsl(296 28% 50% / 0.55)`): tela do produto no hero, com máscara que a dissolve embaixo.
- **Blobs de luz**: três manchas borradas (90px) atrás do hero, em `hsl(296 45% 38% / .55)`, `hsl(278 50% 42% / .45)` e `hsl(312 45% 48% / .4)`, que derivam devagar.

### Named Rules
**The Plum-Tint Rule.** Sombras nunca são pretas: sempre ameixa ou tinta arroxeada.

## Shapes

Cantos generosos. Base de 10px; botões 12px; cartões e telas de produto 16px (`rounded-2xl`); pílulas totalmente redondas para chips e selos. Discos de ícone redondos em ameixa. Bordas de 1px em Linha; no escuro, branco a 15%.

## Components

### Buttons
- **Shape:** 12px, altura mínima 48px (44px no cabeçalho), largura total no celular.
- **Primary:** botão especular em ameixa sólida (#653B69), texto branco, com brilho que segue o cursor na borda. É o único CTA da página: "Entrar na lista de espera" hoje, "Experimente por 14 dias" quando os cadastros reabrirem.
- **Hover / Focus:** brilho especular; `:active` encolhe a 0.97; foco em anel de 2px ameixa (branco sobre escuro), deslocado 3px.

### Linhas de recurso
Texto sem ícone nem cartão: título semibold de 1.125rem, parágrafo em Tinta Suave e fio de 1px em Linha acima de cada item. O espaço e o fio agrupam; cartões com ícone em quadrado não são usados em seções de recurso.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** branco sobre papel; `muted` a 60% em seções alternadas.
- **Shadow Strategy:** Card ou Soft; borda de 1px em Linha.
- **Internal Padding:** 24px.

### Product Screen (assinatura)
Captura real do produto dentro de moldura de 16px com borda e sombra Soft. No hero, a moldura ganha Hero Glow, leve perspectiva (5°) que se achata ao rolar, e dissolve embaixo.

### Pen Strike (assinatura)
Dois traços irregulares em Traço de Caneta desenhados sobre "caderno" e "planilha", em 0,4s cada, e a palavra esmaece para 50% de branco.

### Telas recortadas no celular
Abaixo de 640px, agenda, financeiro e evolução mostram só a área que importa (recorte por CSS, `crop` em `product-ui.tsx`). A agenda também é recortada em coluna estreita no desktop (`zoom`).

### Floating Cards
Cartões pequenos sobre o hero com ícone, título e uma linha, que entram em sequência (2,2s a 2,8s) em posições fixas só no desktop.

### Navigation
Cabeçalho fixo. Sobre o hero é transparente, com logo e links brancos; depois de 24px de rolagem (ou com o menu aberto) vira barra translúcida (`background/90` com blur) com borda inferior em Linha a 60%. No celular o CTA curto ("Lista de espera") fica ao lado do menu. Logo horizontal roxo à esquerda, links de seção centrados em Tinta Suave, CTA à direita. No celular, menu em botão de 44px. Link "Pular para o conteúdo" no topo.

### FAQ
Acordeão em largura de leitura, com título de pergunta em semibold.

## Do's and Don'ts

### Do:
- **Do** usar ameixa (#653B69) como única cor de marca e reservar o CTA principal para ela.
- **Do** mostrar o produto real em `public/screens`, com dados fictícios.
- **Do** manter o texto em português do Brasil, com "soupelvi" em minúsculas.
- **Do** tingir sombras e neutros de ameixa.
- **Do** respeitar `prefers-reduced-motion` e manter alvos de toque de 44px ou mais.

### Don't:
- **Don't** vender a soupelvi com IA, robôs ou brilhos "mágicos" (ela não usa IA); o ícone de cérebro só aparece no cartão "Sem inteligência artificial".
- **Don't** inventar depoimentos, números de clientes ou métricas.
- **Don't** usar cinza puro, preto puro ou sombras pretas.
- **Don't** usar mais de um CTA principal por tela, nem gradientes de texto.
- **Don't** repetir o movimento de entrada em seções abaixo do hero; a página é quieta depois da abertura.
- **Don't** pôr rótulo em maiúsculas acima de título nem repetir o mesmo molde (título, lead, tela, três cartões) em seções seguidas.
