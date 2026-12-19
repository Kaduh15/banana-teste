# 02 — Fluxos de UI, Penpot e Design System

> Preenchido pelo **Designer** (`role:designer`) e validado pelo **PO** com o usuário.

## Referências

- **Arquivo no Penpot:** `Casa da Banana Dourada` ([Abrir arquivo no Penpot](https://penpot-penpot-ea77c5-132-226-157-144.sslip.io/#/workspace?team-id=849747d9-4a1d-80ab-8009-1718ef472f56&project-id=849747d9-4a1d-80ab-8009-1718ef47598c&file-id=849747d9-4a1d-80ab-8009-1e12caa2af7f&page-id=2ec76db9-f059-809c-8009-1e13757116b3))
- **Página de Design System:** [Design System — Casa da Banana Dourada](https://penpot-penpot-ea77c5-132-226-157-144.sslip.io/#/workspace?team-id=849747d9-4a1d-80ab-8009-1718ef472f56&project-id=849747d9-4a1d-80ab-8009-1718ef47598c&file-id=849747d9-4a1d-80ab-8009-1e12caa2af7f&page-id=2ec76db9-f059-809c-8009-1e13756f1ddb)
- **Página de Tokens:** [Tokens — Casa da Banana Dourada (65 tokens ativos)](https://penpot-penpot-ea77c5-132-226-157-144.sslip.io/#/workspace?team-id=849747d9-4a1d-80ab-8009-1718ef472f56&project-id=849747d9-4a1d-80ab-8009-1718ef47598c&file-id=849747d9-4a1d-80ab-8009-1e12caa2af7f&page-id=849747d9-4a1d-80ab-8009-1e12caa2af80)
- **Protótipo / fluxo navegável:** [Telas e Fluxos (Desktop Atacado ↔ Varejo e Mobile Varejo ↔ Atacado)](https://penpot-penpot-ea77c5-132-226-157-144.sslip.io/#/workspace?team-id=849747d9-4a1d-80ab-8009-1718ef472f56&project-id=849747d9-4a1d-80ab-8009-1718ef47598c&file-id=849747d9-4a1d-80ab-8009-1e12caa2af7f&page-id=2ec76db9-f059-809c-8009-1e13757116b3)
- **Issue Pai:** #2
- **PR de documentação:** #4 (`docs/issue-2-ui-flows`, sem merge)

## Design System e Tokens — Editorial Agro com linhas finas

O estilo aprovado para a Landing Page é o **Editorial Agro com linhas finas**: composição editorial em colunas, tipografia serifada de contraste (Fraunces) com trechos em itálico, etiquetas em caixa alta (Plus Jakarta Sans), linhas de `1px` em vez de sombras, quinas retas e fotos reais da colheita. O arquivo mantém o `TokenSet` ativo **`Casa da Banana Dourada`** com **65 Design Tokens** (31 cores, 15 tipográficos, 9 de espaçamento, 5 de raio, 2 de borda e 3 de sombra).

### Cores (31 tokens)

| Token | Valor | Uso no Editorial Agro |
| :--- | :--- | :--- |
| `color.bg.canvas` | `#FFFDF6` | Fundo geral creme polpa da Landing Page e das pranchas |
| `color.bg.subtle` | `#FAF3DD` | Faixas alternadas, campos de foto e trilha do seletor |
| `color.bg.accent` | `#FFF3BF` | Faixa de resumo do modo ativo (Varejo) |
| `color.bg.forest` | `#133A22` | Faixas escuras: Hero, "Como pedir", rodapé e aba Atacado ativa |
| `color.surface.card` | `#FFFFFF` | Cartões de variedade, FAQ e painéis de documentação |
| `color.surface.elevated` | `#FFF9E8` | Blocos de apoio e fallback de contato |
| `color.brand.gold` | `#F4B400` | Ouro da marca, aba Varejo ativa, filetes e etiquetas |
| `color.brand.goldDark` | `#B87D00` | Rótulos em ouro sobre fundo claro |
| `color.brand.leaf` | `#1B5E34` | Verde folha primário de marca (contraste 7.9:1 AAA em branco) |
| `color.brand.leafLight` | `#E6F5EC` | Selo suave de sucesso/contexto |
| `color.whatsapp.primary` | `#15803D` | Botão principal de conversão WhatsApp (contraste 5.1:1 AA com `#FFFFFF`) |
| `color.whatsapp.hover` | `#116932` | Estado hover/active dos botões de WhatsApp |
| `color.whatsapp.surface` | `#DCFCE7` | Superfície suave de confirmação e selos WhatsApp |
| `color.text.primary` | `#1C241E` | Títulos e textos principais (contraste 15.4:1 AAA) |
| `color.text.secondary` | `#4A584E` | Descrições de produto, subtítulos e respostas do FAQ (contraste 7.2:1 AAA) |
| `color.text.muted` | `#637368` | Rótulos auxiliares, legendas e metadados (contraste 4.8:1 AA) |
| `color.text.inverse` | `#FFFDF6` | Texto claro sobre superfícies `#133A22` |
| `color.text.onGold` | `#1C241E` | Texto escuro sobre botões/selos `#F4B400` (contraste 10.6:1 AAA) |
| `color.maturation.verdeBg` / `verdeText` | `#DCFCE7` / `#14532D` | Selo de ponto de maturação `Verde` (transporte/estoque) |
| `color.maturation.deVezBg` / `deVezText` | `#FEF3C7` / `#92400E` | Selo de ponto de maturação `De vez` (giro em 2 a 4 dias) |
| `color.maturation.maduraBg` / `maduraText` | `#FFEDD5` / `#9A3412` | Selo de ponto de maturação `Madura` (consumo imediato) |
| `color.border.subtle` / `strong` / `focus` | `#E6DFC8` / `#CDBE96` / `#1B5E34` | Linhas de `1px` em cartões e divisores; anel de foco visível de `3px` |
| `color.status.success` / `warning` / `danger` / `dangerBg` | `#15803D` / `#B45309` / `#B91C1C` / `#FEF2F2` | Feedbacks de cópia, avisos e cartão de fallback de redirecionamento |

### Tipografia (15 tokens)

| Token | Fonte | Tamanho | Peso | Uso nas pranchas |
| :--- | :--- | :--- | :--- | :--- |
| `font.family.heading` | `Fraunces` | — | `600`, `700` | Títulos, Hero, seções, nomes de variedades e telefone de fallback; itálico em trechos editoriais |
| `font.family.body` | `Plus Jakarta Sans` | — | `400` a `800` | Textos corridos, preços, células, selos, botões, etiquetas e FAQ |
| `font.size.4xl` | `Fraunces` | `42px` | `600` | Headline do Hero Desktop (`02` e `01`) |
| `font.size.3xl` | `Fraunces` | `29px` | `600` | Headline do Hero Mobile (`03` e `04`) |
| `font.size.2xl` | `Fraunces` | `26px` | `600` | Títulos de seção no Desktop |
| `font.size.xl` | `Fraunces` | `23px` | `600` | Títulos de seção no Mobile e blocos editoriais |
| `font.size.lg` | `Fraunces` | `18.5px` | `600` | Nome de variedade e subtítulos de destaque |
| `font.size.md` | `Plus Jakarta Sans` | `13.5px` | `400` | Corpo de texto no Desktop |
| `font.size.sm` | `Plus Jakarta Sans` | `12px` | `700` | Botões, abas e corpo no Mobile |
| `font.size.xs` | `Plus Jakarta Sans` | `10.5px` | `700` | Etiquetas em caixa alta, selos e microtextos com `letter-spacing` |

### Espaçamento, raio, bordas e sombras (19 tokens)

- **Espaçamento (`space.*`):** escala base `4px` (`space.1 = 4px`, `space.2 = 8px`, `space.3 = 12px`, `space.4 = 16px`, `space.6 = 24px`, `space.8 = 32px`, `space.12 = 48px`, `space.16 = 64px`, `space.24 = 96px`).
- **Raio de borda (`radius.*`):** `radius.sm = 2px` (micro-quina em botões, selos e etiquetas editoriais); `radius.md`, `radius.lg`, `radius.xl` e `radius.pill = 0px` (quinas retas em cartões, faixas e imagens).
- **Espessura de borda (`border.*`):** `border.thin = 1px` (linhas editoriais) e `border.focus = 3px` (anel de foco de teclado).
- **Elevação (`shadow.*`):** `shadow.sm`, `shadow.card` e `shadow.elevated` estão **zeradas** (deslocamento, blur e cor transparentes): o Editorial Agro não usa sombra; hierarquia é feita com linhas de `1px`, faixas de cor e espaçamento.

### Componentes reutilizáveis

| Componente | Variantes | Estados | Observações |
| :--- | :--- | :--- | :--- |
| `Button / WhatsAppCTA` | `whatsapp-primary` (`#15803D`), `gold-secondary` (`#F4B400`), `leaf-outline` (contorno `#1B5E34` `1px`) | `default`, `hover` (`#116932`), `focus-visible` (anel `3px` `#1B5E34`), `loading` (*"Abrindo WhatsApp..."*), `disabled` (`#E6DFC8` + texto `#637368`) | Quina `2px`, altura `46–48px`, ícone WhatsApp + rótulo contextual + seta `→`; alvo de toque mínimo `48px` em mobile |
| `ProfileSwitcher` | `atacado-active` (aba `#133A22` com texto `#FFFDF6`), `varejo-active` (aba `#F4B400` com texto `#1C241E`) | `default`, `hover`, `focus-visible`, `no-js-fallback` | Caixa com contorno `1px` `#2A362D`, duas abas iguais; alterna unidades, preços/cotação, logística e payload `wa.me`; combina com a etiqueta de modo ativo (`#133A22` + texto `#F4B400`) e a faixa de resumo (`#FFF3BF` com regras `1px` `#2A362D`) |
| `MaturationBadge` | `verde` (`#DCFCE7` / `#86EFAC` / `#15803D`), `de-vez` (`#FEF3C7` / `#FCD34D` / `#D97706`), `madura` (`#FFEDD5` / `#FDBA74` / `#C2410C`) | `default` | Retângulo de `24px` com raio `2px`, borda `1px`, ponto colorido de `5px` e rótulo em caixa alta (`9.5px`/`700`); não depende só de cor |
| `VarietyCard` | `atacado` (B2B), `varejo` (B2C) | `default`, `hover`, `loading-skeleton` | Cartão branco com borda `1px` `#CDBE96`, sem raio/sombra; foto real em campos de cor com cantos marcados em linha fina; título Fraunces `20px`, descrição, 3 selos de maturação, divisória `1px` `#E4DBC2`, bloco comercial (Atacado: cotação do dia + mínimo 1 caixa; Varejo: preço referência + mínimo 1 kg/1 penca) e CTA `#15803D` |
| `MixedOrderFallbackCard` | `atacado`, `varejo` | `default`, `copied-success` | Bloco `#FFF9E8` com linha de topo/conceito em ouro e borda `1px` `#CDBE96`; telefone `(11) 98842-7310` em Fraunces, texto selecionável e botão copiar `#133A22` |
| `FaqAccordionItem` | `question-item` | `collapsed`, `hover`, `focus-visible`, `expanded` | Itens em caixa branca com linhas `1px` `#E6DFC8`; aberto com borda `#1B5E34`, ícone `−`/`+`, `aria-expanded` e operável por `Enter`/`Espaço` |
| `FallbackContactBar` | `inline-catalog`, `footer-highlight`, `error-drawer` | `default`, `copied-toast` | Garante conversão manual (copiar número ou ligar) se o `wa.me` falhar; telefone sempre em texto puro e botões com alvo de toque adequado |
| `EditorialBand / SectionHeader` | `hero-forest`, `steps-forest`, `paper`, `ledger-gold` | `default` | Faixas `#133A22` com kicker em ouro `#F4B400`; sobre papel, filetes `1px` `#2A362D`/`#E4DBC2`, títulos Fraunces e metadados em Plus Jakarta Sans caixa alta |

## Telas e Fluxos

### Tela 1 — `01 - Desktop (1280px) — Modo Atacado (B2B)`

- **Objetivo:** Apresentar a jornada completa da Landing Page para compradores B2B (mercados, sacolões, padarias e restaurantes), priorizando venda em caixas climatizadas e cotação do dia no WhatsApp sem preços fixos em reais.
- **Link no Penpot:** [Prancha 01 — Desktop Atacado](https://penpot-penpot-ea77c5-132-226-157-144.sslip.io/#/workspace?team-id=849747d9-4a1d-80ab-8009-1718ef472f56&project-id=849747d9-4a1d-80ab-8009-1718ef47598c&file-id=849747d9-4a1d-80ab-8009-1e12caa2af7f&page-id=2ec76db9-f059-809c-8009-1e13757116b3)
- **Layout / hierarquia visual:** Faixa superior de utilidade com telefone visível e regra `1px` `#2A362D` → Masthead editorial com marca, sublinha em caixa alta e CTA escuro `Chamar no WhatsApp` → Hero em bloco 50/50: à esquerda, headline Fraunces `42px` com trecho em itálico, texto de apoio, CTAs retangulares e coluna de maturação em 3 estágios sobre papel; à direita, foto real da colheita com legenda de safra e selo → Seção "Selecione seu perfil de compra" com alternador `Atacado / Varejo` (Atacado ativo em `#133A22`) e faixa de resumo com regras `1px` → "Variedades in natura" em grade de 3 colunas com 5 cartões brancos de borda `1px` (Nanica 22 kg, Prata 20 kg, Maçã 18 kg, Da Terra 20 kg e Ouro 15 kg), foto real, selos de maturação e CTA 1 clique; ao final, cartão de carga mista/telefone em `#FFF9E8` → "Por que escolher a Casa da Banana Dourada?" em bloco 50/50 (foto real do produtor + 4 pilares com setas) → Faixa verde `Como pedir em 3 passos simples` → Logística comparativa em 2 colunas (Entrega Regional B2B × Retirada/Delivery B2C) → Depoimentos em 2 colunas + FAQ curto em acordeão → Rodapé escuro com endereço, horário e bloco de fallback/WhatsApp.
- **Componentes usados:** `SectionHeader`, `HeroShowcase`, `ProfileSwitcher (atacado-active)`, `VarietyCard (atacado)`, `MaturationBadge`, `MixedOrderFallbackCard`, `FaqAccordionItem`, `FallbackContactBar`, `Footer`.
- **Ações e navegação:** Clique na aba `Varejo` navega no protótipo para a Prancha 02 preservando a posição de rolagem; clique nos CTAs abre `wa.me` com mensagem B2B pré-preenchida.
- **Estados:**
  - `loading`: conteúdo HTML estático imediato; ilustrações usam container de proporção fixa com fundo `#FAF3DD` sem deslocamento de layout (`CLS = 0`).
  - `empty`: não aplicável ao catálogo (as 5 variedades são fixas nos dois perfis); cartão complementar orienta consulta de volumes especiais via WhatsApp.
  - `error`: se `wa.me` for bloqueado, o telefone `(11) 98842-7310` está visível em texto selecionável no topo, ao final do catálogo e no rodapé, com botão de cópia rápida.
  - `success`: abertura do WhatsApp com perfil `Atacado` + nome da variedade clicada já preenchidos.
- **Validações e mensagens de erro:** Não há formulários de digitação livre no MVP; o modo Atacado nunca exibe valor fixo em reais, mantendo sempre `"Cotação do dia no WhatsApp"` e pedido mínimo a partir de 1 caixa.

### Tela 2 — `02 - Desktop (1280px) — Modo Varejo (B2C)`

- **Objetivo:** Demonstrar a adaptação imediata da página quando o visitante seleciona o perfil **Varejo (Quilo ou Penca)** para compra doméstica local.
- **Link no Penpot:** [Prancha 02 — Desktop Varejo](https://penpot-penpot-ea77c5-132-226-157-144.sslip.io/#/workspace?team-id=849747d9-4a1d-80ab-8009-1718ef472f56&project-id=849747d9-4a1d-80ab-8009-1718ef47598c&file-id=849747d9-4a1d-80ab-8009-1e12caa2af7f&page-id=2ec76db9-f059-809c-8009-1e13757116b3)
- **Layout / hierarquia visual:** Mantém a grade editorial com linhas finas e o Hero em 50/50; o alternador exibe `Varejo • Quilo ou Penca (B2C)` ativo em amarelo ouro (`#F4B400`) com texto escuro e a etiqueta `VAREJO B2C ATIVO` em `#133A22`, seguida da faixa de resumo `#FFF3BF` e do banner contextual amarelo suave. Os cartões das 5 variedades mostram preços de referência (`Nanica R$ 6,90/kg`, `Prata R$ 8,50/kg`, `Maçã R$ 11,90/kg`, `Da Terra R$ 12,90/kg`, `Ouro R$ 10,90/kg`), pedido mínimo (`1 kg ou 1 penca`), selos de maturação e CTA verde 1 clique. A seção de logística destaca Retirada no Galpão 12 e Delivery Local em duas colunas comparativas.
- **Componentes usados:** `SectionHeader`, `ProfileSwitcher (varejo-active)`, `VarietyCard (varejo)`, `MaturationBadge`, `MixedOrderFallbackCard`, `RetailLogisticsBanner`.
- **Ações e navegação:** Clique na aba `Atacado` retorna para a Prancha 01 no protótipo; CTAs disparam mensagem `wa.me` com perfil `Varejo` e variedade escolhida.
- **Estados:** Mesma cobertura de `loading`, `empty`, `error` e `success` documentada na Prancha 05.
- **Validações e mensagens de erro:** Preços sempre rotulados explicitamente como `(referência)` sem cálculo automático de carrinho ou frete.

### Tela 3 — `03 - Mobile (375px) — Modo Varejo (B2C)` e Tela 4 — `04 - Mobile (375px) — Modo Atacado (B2B)`

- **Objetivo:** Garantir experiência **mobile-first** fluida a partir de `360px` de largura para clientes no celular, com leitura vertical limpa e conversão em 1 toque com o polegar.
- **Link no Penpot:** [Pranchas 03 e 04 — Mobile Varejo e Atacado](https://penpot-penpot-ea77c5-132-226-157-144.sslip.io/#/workspace?team-id=849747d9-4a1d-80ab-8009-1718ef472f56&project-id=849747d9-4a1d-80ab-8009-1718ef47598c&file-id=849747d9-4a1d-80ab-8009-1e12caa2af7f&page-id=2ec76db9-f059-809c-8009-1e13757116b3)
- **Layout / hierarquia visual:** Coluna única de `375px` com margens laterais de `16px`, cabeçalho compacto com CTA direto `"WhatsApp"`, Hero empilhado (headline Fraunces `29px` com trecho em itálico quebrando em 3 linhas dentro de `343px`, texto de apoio, CTAs de largura total com altura `>= 48px` e coluna de maturação em 3 estágios logo abaixo), seletor `Atacado / Varejo` de `56px` de altura, 5 cartões brancos de borda `1px` empilhados com foto real, selos `Verde`, `De vez` e `Madura` sem corte horizontal, blocos de diferenciais com foto e 4 pilares, faixa verde "Como pedir em 3 passos simples" em 3 etapas, logística comparativa, depoimentos, FAQ em acordeão e rodapé completo com cartão de telefone clicável/copiável e respiro inferior.
- **Diferenças entre as variantes:** a Prancha 03 mantém `Varejo • Quilo ou Penca (B2C)` ativo em `#F4B400`, preços de referência por kg/penca (`Nanica R$ 6,90/kg`, `Prata R$ 8,50/kg`, `Maçã R$ 11,90/kg`, `Da Terra R$ 12,90/kg`, `Ouro R$ 10,90/kg`) e retirada no Galpão 12/delivery local; a Prancha 04 mantém `Atacado • Caixas & Lotes (B2B)` ativo em `#133A22`, texto do Hero sobre caixas fechadas de 15 a 22 kg com rota regional, cotação do dia no WhatsApp por caixa e pedido mínimo a partir de 1 caixa.
- **Componentes usados:** Versões responsivas mobile-first de todos os componentes do Design System.
- **Ações e navegação:** Fluxo de protótipo `Mobile — Alternar Varejo / Atacado` conectando as Pranchas 03 e 04.
- **Estados:** Cobertos integralmente na Prancha 05.
- **Validações e mensagens de erro:** Sem truncamento de texto nem rolagem horizontal em `360px+`; headlines e descrições revisadas para não colidir com CTAs, colunas de maturação nem rodapé.

### Tela 5 — `05 - Estados de UI, Mensagens WhatsApp & Fallbacks`

- **Objetivo:** Especificar visualmente para o Dev Front e o QA todos os estados de exceção, feedback e acessibilidade exigidos pelos critérios de aceite da Issue #2.
- **Link no Penpot:** [Prancha 05 — Estados de UI & Fallbacks](https://penpot-penpot-ea77c5-132-226-157-144.sslip.io/#/workspace?team-id=849747d9-4a1d-80ab-8009-1718ef472f56&project-id=849747d9-4a1d-80ab-8009-1718ef47598c&file-id=849747d9-4a1d-80ab-8009-1e12caa2af7f&page-id=2ec76db9-f059-809c-8009-1e13757116b3)
- **Estados detalhados na prancha (Editorial Agro com linhas finas: cartões de quina reta, bordas finas coloridas por estado e sem sombra):**
  - `success`: templates exatos das mensagens `wa.me` para **Atacado** (*"Olá, Casa da Banana Dourada! Sou comprador de *Atacado* e gostaria da cotação do dia por caixa para *Banana Prata*..."*) e **Varejo** (*"Olá, Casa da Banana Dourada! Quero fazer um pedido de *Varejo* (kg ou penca) de *Banana Nanica*..."*), além do toast `"✓ Número (11) 98842-7310 copiado para a área de transferência!"`.
  - `error`: (1) cartão de fallback quando o aplicativo/WhatsApp Web não abre, oferecendo botões `"Copiar (11) 98842-7310"` e `"Ligar por Telefone"`; (2) fallback progressivo sem JavaScript no qual o cartão exibe simultaneamente as condições de Varejo e Atacado sem bloquear nenhum público.
  - `loading`: skeleton de carregamento de imagem em rede móvel lenta preservando altura fixa e botão em estado `"Abrindo conversa no WhatsApp..."`.
  - `empty`: garantia de catálogo estático sempre preenchido com as 5 variedades + padrão visual de consulta direta de lote específico via WhatsApp. O cartão interno do bloco `Empty` foi reposicionado `15px` abaixo da última linha do texto introdutório, eliminando a sobreposição, e a coluna mantém respiro inferior de `46px` até a borda da prancha.
- **Validação visual:** A prancha 05 foi ajustada no Lote 2 e exportada com 1280×1140; a conferência de recorte confirmou o texto introdutório completo (`"...exibimos o cartão de consulta direta:"`) visível acima do cartão interno e sem cortes no rodapé.

## Responsividade e Dispositivos

- **Prioridade:** `mobile-first`
- **Breakpoints:**
  - `360px – 767px` (Mobile): 1 coluna, padding horizontal `16px`, gap `16px`, botões e abas de largura total (`100%`, altura `>= 48px`), Hero `29px` em 3 linhas, coluna de maturação em 3 colunas iguais, seletor de perfil com dois botões lado a lado (`56px` de altura) e rodapé com respiro inferior.
  - `768px – 1279px` (Tablet): catálogo em 2 colunas (`gap: 20px`, padding `32px`), logística e FAQ empilhados ou em 2 colunas simétricas.
  - `1280px+` (Desktop): container centralizado de `1160px` (`padding: 0 60px`), catálogo em grade de 3 colunas (`gap: 25px`), Hero dividido em 2 colunas (proposta de valor + foto real da colheita), logística e Depoimentos/FAQ em 2 colunas.
- **Comportamento em telas pequenas:** Menu superior simplificado focando na marca e no CTA imediato de WhatsApp; selos `Verde`, `De vez` e `Madura` dimensionados para caber em uma única linha mesmo em `360px` (`flex-wrap: wrap` seguro caso o usuário aumente a fonte do sistema).

## Acessibilidade

- **Contraste:** Todos os pares de texto e botões atendem WCAG 2.2 AA ou AAA (`#1C241E` sobre `#FFFDF6` = **15.4:1 AAA**; `#1B5E34` sobre `#FFFFFF` = **7.9:1 AAA**; `#1C241E` sobre `#F4B400` = **10.6:1 AAA**; `#FFFFFF` sobre `#15803D` nos CTAs de WhatsApp = **5.1:1 AA**; `#4A584E` sobre `#FFFFFF` = **7.2:1 AAA**; `#637368` sobre `#FFFFFF` = **4.8:1 AA**).
- **Foco visível:** Anel sólido de `3px` na cor `color.border.focus` (`#1B5E34`) com `outline-offset: 2px` em todos os links, botões, abas do seletor e perguntas do FAQ.
- **Navegação por teclado:** Ordem de tabulação lógica (Topo → Hero CTAs → Alternador `role="tablist"` com suporte a `Tab` e setas → Cartões das 5 variedades → FAQ com `Enter`/`Espaço` → Rodapé).
- **Labels e textos alternativos:** Os selos de maturação combinam ponto visual e texto explícito (`Verde`, `De vez`, `Madura`); botões de WhatsApp incluem o nome da variedade e o perfil ativo no rótulo visível (ex.: `"Cotar Banana Prata (Atacado)"`), evitando textos genéricos repetidos para leitores de tela.
- **Fallback sem JS:** Cada cartão exibe as condições de Varejo e Atacado e mantém os dois links `wa.me` funcionais; o telefone `(11) 98842-7310` permanece em texto selecionável no topo, no catálogo e no rodapé.

## Aprovação Visual

| Rodada / Lote | Data | O que mudou | OK do usuário (via PO) |
| :--- | :--- | :--- | :--- |
| 1 | 2026-12-18 | Criação inicial do arquivo `Casa da Banana Dourada` no Penpot com 65 Tokens ativos, página exclusiva de Tokens, página exclusiva de Design System e 5 pranchas responsivas (Desktop Atacado/Varejo, Mobile Varejo/Atacado e Estados de UI/Fallbacks). | [x] |
| 2 — Lote 1 | 2026-12-18 | Pranchas `02 - Desktop (1280px) — Editorial Agro (Varejo)`, `03 - Mobile (375px) — Editorial Agro (Varejo)` e `04 - Mobile (375px) — Editorial Agro (Atacado)` reconstruídas no estilo Editorial Agro com linhas finas: grade editorial, blocos 50/50, linhas de `1px`, quinas retas, sem sombra, fotos reais, alternador Atacado/Varejo com estado ativo, preços de referência por kg/penca, logística de retirada/delivery local e rodapé completo com respiro inferior. Corrigidas quebras de headline do Hero, título da seção "Como pedir em 3 passos", descrição do PASSO 2 e metadados do catálogo no mobile. | [x] |
| 2 — Lote 2 | 2026-12-18 | Prancha `05 - Estados`: corrigida a sobreposição do cartão interno do bloco `Empty` sobre a última linha do texto introdutório e prancha convertida a quinas retas e sem sombra (linhas finas coloridas por estado). Pranchas `00 - Design Tokens` e `00 - Design System` recriadas no estilo Editorial Agro com os componentes e tokens efetivamente usados (65 tokens; `radius.sm = 2px`; demais raios `0px`; sombras zeradas; escala tipográfica `42px` a `10.5px`). `docs/02-ui-flows.md` atualizado na PR #4 (sem merge) e Issue #2 comentada com o resumo e os links do Penpot. | [ ] Aguardando validação do PO/usuário |
