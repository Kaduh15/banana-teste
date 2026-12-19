# Evidências — Issue #14 (Tema escuro Verde-floresta noturno)

- **Branch de código:** `feature/issue-14-dark-theme`
- **Branch de evidências:** `evidence/issue-14`
- **Base:** `origin/dev` (`b098c39`, já com a Issue #11 / PR #12 e a PR #15 de documentação do tema escuro)
- **Ambiente:** Chrome for Testing 159 (headless), viewport de altura `987px`, fontes locais Fraunces e Plus Jakarta Sans (`document.fonts.ready`), imagens lazy carregadas antes das capturas.

## Matriz das 28 combinações (HTTP)

`7 larguras × 2 perfis × 2 temas` em `http://127.0.0.1:8795/index.html`:

| Largura | Perfis | Temas | Overflow horizontal | Elementos cortados/fora da viewport | Toggle | Sobreposição no cabeçalho | Blocos editoriais (largura útil) | H1 |
|---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| 360px | Atacado / Varejo | Claro / Escuro | 0 | 0 | 48×48 | 0 | 328px | 3 linhas |
| 375px | Atacado / Varejo | Claro / Escuro | 0 | 0 | 48×48 | 0 | 343px | 3 linhas |
| 768px | Atacado / Varejo | Claro / Escuro | 0 | 0 | 48×48 | 0 | 319–320px | 3 linhas |
| 1280px | Atacado / Varejo | Claro / Escuro | 0 | 0 | 48×48 | 0 | 519–520px | 3 linhas |
| 1440px | Atacado / Varejo | Claro / Escuro | 0 | 0 | 48×48 | 0 | 519–520px | 3 linhas |
| 1920px | Atacado / Varejo | Claro / Escuro | 0 | 0 | 48×48 | 0 | 519–520px | 3 linhas |
| 2560px | Atacado / Varejo | Claro / Escuro | 0 | 0 | 48×48 | 0 | 519–520px | 3 linhas |

- **Capturas completas:** `{claro|escuro}-{atacado|varejo}-{360|375|768|1280|1440|1920|2560}-full.jpg` (28 arquivos).
- **Dobra 2560×987:** `{claro|escuro}-{atacado|varejo}-2560-2560x987-fold.jpg` (4 arquivos).
- **Medições brutas:** `measurements.json` (inclui alturas, caixas do cabeçalho, cores computadas, overflow e larguras dos 6 blocos).
- **Altura do cabeçalho:** `122px` de 768px a 2560px (igual ao `dev`); `193.5px` em 360/375px. No mobile, a marca mantém tamanho e texto atuais e ocupa a primeira linha; o botão Sol/Lua de `48×48` e o CTA ficam na segunda linha, sem aperto nem sobreposição.
- **Fotos:** as 7 imagens carregaram (`naturalWidth > 0`) em todas as combinações, sem filtros ou troca de moldura.

## Matriz via `file://` (12 combinações)

`3 larguras × 2 perfis × 2 temas` abrindo o `index.html` direto do disco:

- Arquivos `file-{claro|escuro}-{atacado|varejo}-{375|1280|2560}-full.jpg`.
- Resultado: `overflow = 0`, `0` elementos cortados, toggle `48×48`, sem sobreposição, mesmas larguras úteis da matriz HTTP.
- **Persistência em `file://`:** **SUPORTADA** no Chrome for Testing 159 (teste 12 do `functional-tests.json`: `localStorage` gravou `dark` e a recarga manteve o tema escuro). Em `http://` também persiste. Quando o navegador bloqueia leitura/escrita, o código usa `try/catch` e mantém a decisão na página.

## Estados interativos (capturas)

- `state-dark-1440-toggle-focus.jpg` — foco de teclado no Sol/Lua: anel externo de `2px` `#F2C14E` com `2px` de afastamento.
- `state-dark-1440-toggle-hover.jpg` — hover: fundo `#16382A`, borda `#4E7C63`, ícone `#FFD166`.
- `state-light-1440-toggle-focus.jpg` — foco no tema claro: anel `2px` `#B87D00` (3,2:1 sobre o creme).
- `state-dark-1440-whatsapp-focus.jpg` — foco no CTA WhatsApp: anel `2px` `#F2C14E` com afastamento.
- `state-dark-1440-faq-open.jpg` / `state-dark-1440-faq-closed.jpg` — FAQ aberta e fechada.

## Testes funcionais (`functional-tests.json` / `.log`)

**20/20 verificações aprovadas** no Chrome headless (HTTP e `file://`):

1. HTTP, sistema claro, primeira visita: abre no claro, Lua visível, `aria-label="Alternar para o tema escuro"`, `aria-pressed="false"`.
2. HTTP, sistema escuro, primeira visita: abre no escuro, Sol visível, `aria-label="Alternar para o tema claro"`, `aria-pressed="true"`.
3. Clique/Enter aplica o tema na hora, grava `cbd.theme=dark`, atualiza rótulo/estado e anuncia "Tema escuro aplicado."; preserva rolagem, perfil Varejo, FAQ aberta/fechada e foco no botão (variação de 1px tolerada por arredondamento de rolagem).
4. Recarga com escolha `dark` salva prevalece sobre o sistema claro.
5. Espaço alterna de volta para claro, grava `light` e anuncia "Tema claro aplicado.".
6. Escolha `light` salva prevalece sobre o sistema escuro (e `color-scheme: light`).
7. Script síncrono do `<head>` aplica `dark` salvo antes do CSS e do script `defer` (sem piscar); bloqueando `theme.js`, o botão continua oculto e a página já pinta escura.
8. `matchMedia`: mudança do sistema no modo automático troca o tema e atualiza `aria-pressed`/rótulo/ícone.
9. Depois da escolha manual, mudanças do sistema não sobrescrevem a decisão.
10. Valor inválido em `cbd.theme` (`roxo`) é ignorado e a página segue o sistema.
11. Leitura bloqueada (`getItem` lança erro): modo automático funciona; após clicar, a decisão manual permanece mesmo com mudança do sistema; nenhum erro de página.
12. Escrita bloqueada (`setItem` lança erro): clique aplica o tema e mantém a decisão na página; nenhum erro de página.
13. Leitura e escrita bloqueadas: carrega no automático e alterna na página sem erros.
14. JavaScript desligado + sistema escuro: tema escuro via CSS, botão oculto (`display:none`), 20 links `wa.me` e 3 `tel:` presentes (todos os perfis/contatos funcionais).
15. `file://` claro: primeira visita clara, clique aplica escuro, persistência funcionou após recarga (`SUPPORTED`).
16. `file://` sistema escuro: primeira visita já escura, ícone Sol e `aria-pressed="true"`.
17. Teclado e foco: botão `48×48`, anel `2px` `#B87D00` no claro e `#F2C14E` no escuro com `offset: 2px`, ordem de foco leva ao WhatsApp; `Enter` e `Espaço` funcionam.
18. Cores-chave do escuro conferem com os tokens (fundo `#0B1F17`, hero `#0E281D`, cartão `#102A20`, faixa `#123527`, rodapé `#07160F`, ticket `#102C21`, CTA `#15803D`/branco, apoio `#1B4A33`, dourado `#F2C14E` com texto `#0B1F17`, selos `#173F2B`/`#A7E8BC`, `#3D3115`/`#F5D27A`, `#432416`/`#FFB48A`, aba Atacado `#1B4A33`, logística `#0F2A21`, telefone de topo `#7FD49A`).
19. Cores-chave do claro conferem com o tema aprovado.
20. Cabeçalho: CTA com altura `>= 48px` e toggle dentro da viewport em todas as larguras.

## Contraste (`contrast-audit.json`)

- `622` verificações de texto em 4 combinações (`claro/escuro × Atacado/Varejo`, 1280px) com composição real de alfa sobre o fundo efetivo.
- **0 falhas** (critério WCAG AA: 4,5:1 para texto normal e 3:1 para texto grande/negrito).
- **Menor razão encontrada:** `5,02:1` (texto branco no CTA WhatsApp `#15803D`).
- Selos de maturação no escuro: Verde `8,4:1`, De vez `8,7:1`, Madura `8,1:1` (pares dos tokens oficiais); texto principal `#F2ECDC` sobre `#0B1F17` = `14,6:1`.

## Comparação do tema claro com `dev` (`light-comparison-vs-dev.json`)

Comparação de estilos computados em 1280px (antes da entrega, base de código da #11 `638352a` × depois) em 60 seletores:

- **Cores, bordas, fontes, tipografia e espaçamentos de conteúdo:** idênticos.
- **Diferenças esperadas:** o cabeçalho ganha o botão Sol/Lua e o layout em grade (a marca divide a linha com o novo controle; a largura da caixa da marca reduz 60px e o texto continua centralizado no desktop; no mobile vai para a primeira linha); o banner de perfil volta a ocupar a largura inteira porque a regra de padding da #11 passou a mirar apenas os cartões de logística (`.logistics-card.wholesale/.retail`), como previsto no design; e os cartões de logística recebem apenas uma sombra interna transparente no claro (sem efeito visual).

## Observações de escopo

- Textos comerciais, preços, regras de pedido, links e mensagens `wa.me` não foram alterados; o `index.html` recebeu apenas o script síncrono de tema, o link do CSS escuro, o `theme.js` e o botão/região de anúncio no cabeçalho.
- `profiles.js` e `contact.js` não foram modificados.
- Nitidez e dobra da foto do Hero em `2560×987` permanecem como na #11 (fora do escopo da #14).
- No mobile, a marca mantém o tamanho e o texto atuais (23px, quebra em 2 linhas em 360/375px) para preservar o tema claro; o controle Sol/Lua de 48px fica na segunda linha ao lado do CTA, com folga e sem sobreposição.
