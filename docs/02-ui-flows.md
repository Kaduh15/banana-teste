# 02 — Fluxos de UI, Penpot e Design System

> Preenchido pelo **Designer** (`role:designer`) e validado pelo **PO** com o usuário.

## Referências

- **Arquivo no Penpot:** `Casa da Banana Dourada` ([Abrir arquivo no Penpot](https://penpot-penpot-ea77c5-132-226-157-144.sslip.io/#/workspace?team-id=849747d9-4a1d-80ab-8009-1718ef472f56&project-id=849747d9-4a1d-80ab-8009-1718ef47598c&file-id=849747d9-4a1d-80ab-8009-1e12caa2af7f&page-id=2ec76db9-f059-809c-8009-1e13757116b3))
- **Página de Design System:** [Design System — Casa da Banana Dourada](https://penpot-penpot-ea77c5-132-226-157-144.sslip.io/#/workspace?team-id=849747d9-4a1d-80ab-8009-1718ef472f56&project-id=849747d9-4a1d-80ab-8009-1718ef47598c&file-id=849747d9-4a1d-80ab-8009-1e12caa2af7f&page-id=2ec76db9-f059-809c-8009-1e13756f1ddb)
- **Página de Tokens:** [Tokens — Casa da Banana Dourada (65 tokens ativos)](https://penpot-penpot-ea77c5-132-226-157-144.sslip.io/#/workspace?team-id=849747d9-4a1d-80ab-8009-1718ef472f56&project-id=849747d9-4a1d-80ab-8009-1718ef47598c&file-id=849747d9-4a1d-80ab-8009-1e12caa2af7f&page-id=849747d9-4a1d-80ab-8009-1e12caa2af80)
- **Protótipo / fluxo navegável:** [Telas e Fluxos (Desktop Atacado ↔ Varejo e Mobile Varejo ↔ Atacado)](https://penpot-penpot-ea77c5-132-226-157-144.sslip.io/#/workspace?team-id=849747d9-4a1d-80ab-8009-1718ef472f56&project-id=849747d9-4a1d-80ab-8009-1718ef47598c&file-id=849747d9-4a1d-80ab-8009-1e12caa2af7f&page-id=2ec76db9-f059-809c-8009-1e13757116b3)
- **Issue Pai:** #2

## Design System e Tokens

O arquivo conta com o `TokenSet` ativo **`Casa da Banana Dourada`** contendo **65 Design Tokens** vinculados aos componentes e pranchas, com identidade visual **fresca, acolhedora e vibrante** inspirada em feira/empório tropical (creme polpa, amarelo ouro da fruta e verde folha profundo).

### Cores (31 tokens)

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `color.bg.canvas` | `#FFFDF6` | Fundo geral creme polpa da Landing Page |
| `color.bg.subtle` | `#FAF3DD` | Fundo de seções alternadas e trilha do seletor |
| `color.bg.accent` | `#FFF3BF` | Destaque solar e banner ativo do modo Varejo |
| `color.bg.forest` | `#133A22` | Superfície escura do Hero, passos, rodapé e aba Atacado ativa |
| `color.surface.card` | `#FFFFFF` | Cartões das 5 variedades, diferenciais, depoimentos e FAQ |
| `color.surface.elevated` | `#FFF9E8` | Cartões de apoio, pedido misto e fallback de contato |
| `color.brand.gold` | `#F4B400` | Amarelo ouro da marca, CTAs secundários e aba Varejo ativa |
| `color.brand.goldDark` | `#B87D00` | Âmbar escuro de apoio para bordas e rótulos |
| `color.brand.leaf` | `#1B5E34` | Verde folha primário de marca (contraste 7.9:1 AAA em branco) |
| `color.brand.leafLight` | `#E6F5EC` | Fundo suave do banner ativo do modo Atacado |
| `color.whatsapp.primary` | `#15803D` | Botão principal de conversão WhatsApp (contraste 5.1:1 AA com texto `#FFFFFF`) |
| `color.whatsapp.hover` | `#116932` | Estado hover/active dos botões de WhatsApp |
| `color.whatsapp.surface` | `#DCFCE7` | Superfície suave de confirmação e selos WhatsApp |
| `color.text.primary` | `#1C241E` | Títulos e textos principais (contraste 15.4:1 AAA) |
| `color.text.secondary` | `#4A584E` | Descrições de produto, subtítulos e respostas do FAQ (contraste 7.2:1 AAA) |
| `color.text.muted` | `#637368` | Rótulos auxiliares e legendas (contraste 4.8:1 AA) |
| `color.text.inverse` | `#FFFDF6` | Texto claro sobre superfícies `#133A22` |
| `color.text.onGold` | `#1C241E` | Texto escuro sobre botões/selos `#F4B400` (contraste 10.6:1 AAA) |
| `color.maturation.verdeBg` / `verdeText` | `#DCFCE7` / `#14532D` | Selo de ponto de maturação `Verde` (transporte/estoque) |
| `color.maturation.deVezBg` / `deVezText` | `#FEF3C7` / `#92400E` | Selo de ponto de maturação `De vez` (giro em 2 a 4 dias) |
| `color.maturation.maduraBg` / `maduraText` | `#FFEDD5` / `#9A3412` | Selo de ponto de maturação `Madura` (consumo imediato) |
| `color.border.subtle` / `strong` / `focus` | `#E6DFC8` / `#CDBE96` / `#1B5E34` | Bordas de cartões, controles e anel de foco visível de 3px |
| `color.status.success` / `warning` / `danger` / `dangerBg` | `#15803D` / `#B45309` / `#B91C1C` / `#FEF2F2` | Feedbacks de cópia, avisos e cartão de fallback de redirecionamento |

### Tipografia (15 tokens)

| Token | Fonte | Tamanho | Peso | Uso |
| :--- | :--- | :--- | :--- | :--- |
| `font.family.heading` | `Fraunces` | — | `600`, `700` | Identidade da marca, títulos de Hero, seções e nomes das variedades |
| `font.family.body` | `Plus Jakarta Sans` | — | `400` a `800` | Textos corridos, preços, caixas, selos de maturação, botões e FAQ |
| `font.size.4xl` / `3xl` | `Fraunces` | `48px` / `36px` | `700` | Headline principal Desktop (`37–48px`) e cabeçalhos de seção (`30–36px`) |
| `font.size.2xl` / `xl` | `Fraunces` | `28px` / `22px` | `700` / `600` | Headline Mobile (`25–28px`) e títulos dos cartões de variedade (`19–22px`) |
| `font.size.lg` / `md` | `Plus Jakarta Sans` | `18px` / `16px` | `600` / `400` | Subtítulo do Hero, preços de referência e parágrafos |
| `font.size.sm` / `xs` | `Plus Jakarta Sans` | `14px` / `12px` | `600` / `700` | Botões WhatsApp, abas Atacado/Varejo, selos `Verde` / `De vez` / `Madura` |

### Espaçamento, raio e sombras (19 tokens)

- **Espaçamento (`space.*`):** escala base 4px (`space.1 = 4px`, `space.2 = 8px`, `space.3 = 12px`, `space.4 = 16px`, `space.6 = 24px`, `space.8 = 32px`, `space.12 = 48px`, `space.16 = 64px`, `space.24 = 96px`).
- **Raio de borda (`radius.*`):** `radius.sm = 8px`, `radius.md = 12px`, `radius.lg = 16px`, `radius.xl = 24px` (cartões e seções) e `radius.pill = 999px` (botões, selos de maturação e seletor de perfil).
- **Espessura de borda (`border.*`):** `border.thin = 1px` e `border.focus = 3px` (anel de foco de teclado).
- **Sombras (`shadow.*`):**
  - `shadow.sm`: `0 2px 8px rgba(28, 36, 30, 0.06)` (abas ativas e acordeão fechado)
  - `shadow.card`: `0 8px 24px rgba(28, 36, 30, 0.08)` (cartões de variedade e blocos de logística)
  - `shadow.elevated`: `0 16px 36px rgba(19, 58, 34, 0.14)` (Hero principal)

### Componentes reutilizáveis

| Componente | Variantes | Estados | Observações |
| :--- | :--- | :--- | :--- |
| `Button / WhatsAppCTA` | `whatsapp-primary`, `gold-secondary`, `leaf-outline` | `default`, `hover`, `focus-visible` (anel 3px `#1B5E34`), `loading` (*"Abrindo WhatsApp..."*), `disabled` | Altura mínima `48px` em mobile para alvo de toque acessível; ícone vetorial + texto claro |
| `ProfileSwitcher` | `atacado-active`, `varejo-active` | `default`, `hover`, `focus-visible`, `no-js-fallback` | Controle `role="tablist"` que alterna unidades, preços/cotações, logística e mensagem `wa.me` |
| `MaturationBadge` | `verde`, `de-vez`, `madura` | `default` | Combina cor de fundo, indicador circular colorido e texto legível (não depende apenas de cor) |
| `VarietyCard` | `atacado` (B2B), `varejo` (B2C) | `default`, `hover`, `loading-skeleton` | Exibe ilustração da variedade, descrição curta, os 3 pontos de maturação, bloco comercial e CTA 1 clique |
| `MixedOrderFallbackCard` | `atacado`, `varejo` | `default`, `copied-success` | Destaca combinação de lotes/sacolas mistas e exibe telefone `(11) 98842-7310` em texto puro |
| `FaqAccordionItem` | `question-item` | `collapsed`, `hover`, `focus-visible`, `expanded` | Operável por clique/toque e teclado (`Enter`/`Espaço`), com `aria-expanded` e ícone `+` / `−` |
| `FallbackContactBar` | `inline-catalog`, `footer-highlight`, `error-drawer` | `default`, `copied-toast` | Garante conversão manual (copiar número ou ligar) caso o redirecionamento `wa.me` falhe |

## Telas e Fluxos

### Tela 1 — `01 - Desktop (1280px) — Modo Atacado (B2B)`

- **Objetivo:** Apresentar a jornada completa da Landing Page para compradores B2B (mercados, sacolões, padarias e restaurantes), priorizando venda em caixas climatizadas e cotação do dia no WhatsApp sem preços fixos em reais.
- **Link no Penpot:** [Prancha 01 — Desktop Atacado](https://penpot-penpot-ea77c5-132-226-157-144.sslip.io/#/workspace?team-id=849747d9-4a1d-80ab-8009-1718ef472f56&project-id=849747d9-4a1d-80ab-8009-1718ef47598c&file-id=849747d9-4a1d-80ab-8009-1e12caa2af7f&page-id=2ec76db9-f059-809c-8009-1e13757116b3)
- **Layout / hierarquia visual:** Faixa superior de confiança (colheita 48h + telefone visível) → Cabeçalho com marca e CTA rápido → Hero escuro (`#133A22`) com proposta híbrida e vitrine dos 3 estágios de maturação → Alternador de perfil com `Atacado • Caixas & Lotes (B2B)` ativo + faixa resumo B2B → Grade 3x2 com as 5 variedades (**Nanica 22 kg, Prata 20 kg, Maçã 18 kg, Da Terra 20 kg e Ouro 15 kg**) + cartão de carga mista e telefone visível → Diferenciais (4 pilares) + "Como pedir em 3 passos" → Logística comparativa (Entrega Regional B2B destacada vs. Retirada/Delivery B2C) → Depoimentos (B2B e B2C) + FAQ curto → Rodapé com endereço/horário fictícios e caixa de fallback do WhatsApp.
- **Componentes usados:** `Navbar`, `HeroShowcase`, `ProfileSwitcher (atacado-active)`, `VarietyCard (atacado)`, `MaturationBadge`, `MixedOrderFallbackCard`, `FaqAccordionItem`, `Footer`.
- **Ações e navegação:** Clique na aba `Varejo` navega no protótipo para a Prancha 02 preservando a posição de rolagem; clique nos CTAs abre `wa.me` com mensagem B2B pré-preenchida.
- **Estados:**
  - `loading`: conteúdo HTML estático imediato; ilustrações usam container de proporção fixa com skeleton creme (`#EFE9D5`) sem deslocamento de layout (`CLS = 0`).
  - `empty`: não aplicável ao catálogo (as 5 variedades são fixas nos dois perfis); cartão complementar orienta consulta de volumes especiais via WhatsApp.
  - `error`: se `wa.me` for bloqueado, o telefone `(11) 98842-7310` está visível em texto selecionável no topo, ao final do catálogo e no rodapé, com botão de cópia rápida.
  - `success`: abertura do WhatsApp com perfil `Atacado` + nome da variedade clicada já preenchidos.
- **Validações e mensagens de erro:** Não há formulários de digitação livre no MVP; o modo Atacado nunca exibe valor fixo em reais, mantendo sempre `"Cotação do dia no WhatsApp"` e pedido mínimo a partir de 1 caixa.

### Tela 2 — `02 - Desktop (1280px) — Modo Varejo (B2C)`

- **Objetivo:** Demonstrar a adaptação imediata da página quando o visitante seleciona o perfil **Varejo (Quilo ou Penca)** para compra doméstica local.
- **Link no Penpot:** [Prancha 02 — Desktop Varejo](https://penpot-penpot-ea77c5-132-226-157-144.sslip.io/#/workspace?team-id=849747d9-4a1d-80ab-8009-1718ef472f56&project-id=849747d9-4a1d-80ab-8009-1718ef47598c&file-id=849747d9-4a1d-80ab-8009-1e12caa2af7f&page-id=2ec76db9-f059-809c-8009-1e13757116b3)
- **Layout / hierarquia visual:** Alternador com `Varejo • Quilo ou Penca (B2C)` ativo em amarelo ouro (`#F4B400`), banner contextual amarelo suave, cartões das 5 variedades exibindo preços de referência (`Nanica R$ 6,90/kg`, `Prata R$ 8,50/kg`, `Maçã R$ 11,90/kg`, `Da Terra R$ 12,90/kg`, `Ouro R$ 10,90/kg`) e pedido mínimo simples (`1 kg ou 1 penca`), seguidos pelo destaque de Retirada no Galpão e Delivery Local.
- **Componentes usados:** `ProfileSwitcher (varejo-active)`, `VarietyCard (varejo)`, `MaturationBadge`, `MixedOrderFallbackCard`, `RetailLogisticsBanner`.
- **Ações e navegação:** Clique na aba `Atacado` retorna para a Prancha 01 no protótipo; CTAs disparam mensagem `wa.me` com perfil `Varejo` e variedade escolhida.
- **Estados:** Mesma cobertura de `loading`, `empty`, `error` e `success` documentada na Prancha 05.
- **Validações e mensagens de erro:** Preços sempre rotulados explicitamente como `(referência)` sem cálculo automático de carrinho ou frete.

### Tela 3 — `03 - Mobile (375px) — Modo Varejo (B2C)` e Tela 4 — `04 - Mobile (375px) — Modo Atacado (B2B)`

- **Objetivo:** Garantir experiência **mobile-first** fluida a partir de `360px` de largura para clientes no celular, com leitura vertical limpa e conversão em 1 toque com o polegar.
- **Link no Penpot:** [Pranchas 03 e 04 — Mobile Varejo e Atacado](https://penpot-penpot-ea77c5-132-226-157-144.sslip.io/#/workspace?team-id=849747d9-4a1d-80ab-8009-1718ef472f56&project-id=849747d9-4a1d-80ab-8009-1718ef47598c&file-id=849747d9-4a1d-80ab-8009-1e12caa2af7f&page-id=2ec76db9-f059-809c-8009-1e13757116b3)
- **Layout / hierarquia visual:** Coluna única com margens laterais de `16px`, cabeçalho compacto com CTA direto `"WhatsApp"`, Hero empilhado com botões 100% largura (`48px` de altura), seletor `Atacado / Varejo` de `56px` de altura, 5 cartões empilhados com os 3 selos `Verde`, `De vez` e `Madura` sem corte horizontal, blocos de diferenciais, 3 passos, logística, depoimentos, FAQ e rodapé com cartão de telefone clicável/copiável.
- **Componentes usados:** Versões responsivas mobile-first de todos os componentes do Design System.
- **Ações e navegação:** Fluxo de protótipo `Mobile — Alternar Varejo / Atacado` conectando as Pranchas 03 e 04.
- **Estados:** Cobertos integralmente na Prancha 05.
- **Validações e mensagens de erro:** Sem truncamento de texto nem rolagem horizontal em `360px+`.

### Tela 5 — `05 - Estados de UI, Mensagens WhatsApp & Fallbacks`

- **Objetivo:** Especificar visualmente para o Dev Front e o QA todos os estados de exceção, feedback e acessibilidade exigidos pelos critérios de aceite da Issue #2.
- **Link no Penpot:** [Prancha 05 — Estados de UI & Fallbacks](https://penpot-penpot-ea77c5-132-226-157-144.sslip.io/#/workspace?team-id=849747d9-4a1d-80ab-8009-1718ef472f56&project-id=849747d9-4a1d-80ab-8009-1718ef47598c&file-id=849747d9-4a1d-80ab-8009-1e12caa2af7f&page-id=2ec76db9-f059-809c-8009-1e13757116b3)
- **Estados detalhados na prancha:**
  - `success`: templates exatos das mensagens `wa.me` para **Atacado** (*"Olá, Casa da Banana Dourada! Sou comprador de *Atacado* e gostaria da cotação do dia por caixa para *Banana Prata*..."*) e **Varejo** (*"Olá, Casa da Banana Dourada! Quero fazer um pedido de *Varejo* (kg ou penca) de *Banana Nanica*..."*), além do toast `"✓ Número (11) 98842-7310 copiado para a área de transferência!"`.
  - `error`: (1) cartão de fallback quando o aplicativo/WhatsApp Web não abre, oferecendo botões `"Copiar (11) 98842-7310"` e `"Ligar por Telefone"`; (2) fallback progressivo sem JavaScript no qual o cartão exibe simultaneamente as condições de Varejo e Atacado sem bloquear nenhum público.
  - `loading`: skeleton de carregamento de imagem em rede móvel lenta preservando altura fixa e botão em estado `"Abrindo conversa no WhatsApp..."`.
  - `empty`: garantia de catálogo estático sempre preenchido com as 5 variedades + padrão visual de consulta direta de lote específico via WhatsApp.

## Responsividade e Dispositivos

- **Prioridade:** `mobile-first`
- **Breakpoints:**
  - `360px – 767px` (Mobile): 1 coluna, padding horizontal `16px`, gap `16px`, botões de largura total (`100%`, altura `>= 48px`), seletor de perfil com dois botões lado a lado de `48px` de altura.
  - `768px – 1279px` (Tablet): catálogo em 2 colunas (`gap: 20px`, padding `32px`), logística e FAQ empilhados ou em 2 colunas simétricas.
  - `1280px+` (Desktop): container centralizado de `1160px` (`padding: 0 60px`), catálogo em grade de 3 colunas (`gap: 25px`), Hero dividido em 2 colunas (proposta de valor + vitrine de maturação), logística e Depoimentos/FAQ em 2 colunas.
- **Comportamento em telas pequenas:** Menu superior simplificado focando na marca e no CTA imediato de WhatsApp; selos `Verde`, `De vez` e `Madura` dimensionados para caber em uma única linha mesmo em `360px` (`flex-wrap: wrap` seguro caso o usuário aumente a fonte do sistema).

## Acessibilidade

- **Contraste:** Todos os pares de texto e botões atendem WCAG 2.2 AA ou AAA (`#1C241E` sobre `#FFFDF6` = **15.4:1 AAA**; `#1B5E34` sobre `#FFFFFF` = **7.9:1 AAA**; `#1C241E` sobre `#F4B400` = **10.6:1 AAA**; `#FFFFFF` sobre `#15803D` nos CTAs de WhatsApp = **5.1:1 AA**).
- **Foco visível:** Anel sólido de `3px` na cor `color.border.focus` (`#1B5E34`) com `outline-offset: 2px` em todos os links, botões, abas do seletor e perguntas do FAQ.
- **Navegação por teclado:** Ordem de tabulação lógica (Topo → Hero CTAs → Alternador `role="tablist"` com suporte a `Tab` e setas → Cartões das 5 variedades → FAQ com `Enter`/`Espaço` → Rodapé).
- **Labels e textos alternativos:** Os selos de maturação combinam ponto visual e texto explícito (`Verde`, `De vez`, `Madura`); botões de WhatsApp incluem o nome da variedade e o perfil ativo no rótulo visível (ex.: `"Cotar Banana Prata (Atacado)"`), evitando textos genéricos repetidos para leitores de tela.

## Aprovação Visual

| Rodada | Data | O que mudou | OK do usuário (via PO) |
| :--- | :--- | :--- | :--- |
| 1 | 2026-12-18 | Criação inicial do arquivo `Casa da Banana Dourada` no Penpot com 65 Tokens ativos, página exclusiva de Tokens, página exclusiva de Design System e 5 pranchas responsivas (Desktop Atacado/Varejo, Mobile Varejo/Atacado e Estados de UI/Fallbacks). | [ ] |
