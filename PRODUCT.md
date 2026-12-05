# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Fisioterapeutas que atuam com fisioterapia pélvica, principalmente autônomos: atendem em uma ou várias clínicas, em consultório próprio, particular ou em domicílio, e constroem a própria carteira de pacientes. Clínicas com vários profissionais também usam o produto, mas não são o foco da comunicação. Na landing, o visitante decide se quer experimentar a soupelvi.

## Product Purpose

A soupelvi é o sistema de gestão do fisioterapeuta pélvico: agenda, pacientes, prontuário, anamnese, evolução, documentos, financeiro e portal da paciente. A landing apresenta o produto e leva o profissional a experimentar. Sucesso: profissionais cadastrados (hoje, na lista de espera) e depois em teste de 14 dias.

## Positioning

"A clínica pode mudar. Seus pacientes continuam com você." O sistema pertence ao profissional, não ao local onde ele atende. Uma assinatura, todo o sistema, pacientes ilimitados, sem planos escalonados. Feito só para fisioterapia pélvica, sem IA.

## Operating Context

Landing de uma operação da Blvckship (rodapé identifica a operadora). Stack: TanStack Start, React, Tailwind, shadcn/ui, Vite, deploy na Vercel, Turnstile no cadastro, Vercel Analytics. Textos legais em /termos e /privacidade. Produto vive em repositórios irmãos (pelvi-app, pelvi-ui, pelvi-admin).

## Capabilities and Constraints

- Cadastros pausados (SIGNUPS_PAUSED, SOU-190): a página capta lista de espera e esconde teste de 14 dias, preço e dúvidas de pagamento. Quando reabrir, volta ao fluxo de teste de 14 dias sem cartão.
- Promoção Purple Week (PURPLE_WEEK) e preços ficam em src/lib/promo.ts.
- Dados de saúde são sensíveis (LGPD): nunca usar dados ou prints reais de pacientes; só dados fictícios de demonstração.
- Idioma: português do Brasil.

## Brand Commitments

- Nome sempre **soupelvi**, minúsculas, sem ponto final, mesmo no início de frase. Nunca "Sou Pelvi", "SouPelvi" ou "Pelvi" em texto público.
- Frase institucional: "Feito pra quem vive a fisioterapia pélvica."
- Tom humano, acolhedor, de colega para colega; linguagem simples, sem jargão de TI; pouco emoji e pouca exclamação.
- Zero IA: nunca prometer, sugerir ou usar IA como atrativo.
- Não associar a nenhuma escola, método ou profissional conhecido de terceiros.

## Evidence on Hand

- Parceiros reais, citáveis: public/parceiros.
- Telas do produto real, com dados fictícios: public/screens.
- Logos em design/logos e public/brand.
- Não existem depoimentos, clientes numerados nem métricas de uso. Não fabricar.

## Product Principles

1. O profissional vem primeiro, a clínica depois.
2. Uma assinatura, um preço, todo o sistema: nada de planos ou recursos bloqueados.
3. Cuidado humano e dados do profissional protegidos, não automação nem IA.
4. Prova só com o que existe: telas reais, parceiros reais, nada inventado.

## Accessibility & Inclusion

Nenhum requisito específico estabelecido; seguir boas práticas WCAG AA por padrão.
