# Evidências — Issue #11 (layout em telas largas)

- **Branch de código:** `fix/issue-11-widescreen-layout` (commit `113fbf8`)
- **Base das capturas “antes”:** `dev` em `98005e2`
- **Ambiente:** Google Chrome for Testing 159 (headless), viewport `987px` de altura, fontes locais Fraunces e Plus Jakarta Sans carregadas (`document.fonts.status = loaded`)
- **Perfis:** Atacado e Varejo (`JS` ligado); FAQ aberta (1ª aberta por padrão) e fechada medidas; a largura útil não muda entre os dois estados (`contentWidthsEqual: true` em toda a matriz).

## Matriz de medidas (largura útil de conteúdo nos 6 blocos)

A faixa `519–520px` reflete o `border-inline-start: 1px` da coluna direita; o alvo do parecer é `520 ± 2px`.

| Largura CSS | Antes (px) | Depois (px) | Linhas H1 antes | Linhas H1 depois | scrollWidth antes | scrollWidth depois | Elementos cortados antes → depois | FAQ fechada preserva largura |
|---:|---:|---:|---:|---:|---:|---:|---:|:---:|
| 360px | 328 | 328 | 3 | 3 | 360 | 360 | 0 → 0 | sim |
| 375px | 343 | 343 | 3 | 3 | 375 | 375 | 0 → 0 | sim |
| 768px | 319–320 | 319–320 | 3 | 3 | 768 | 768 | 0 → 0 | sim |
| 1280px | 519–520 | 519–520 | 3 | 3 | 1280 | 1280 | 0 → 0 | sim |
| 1440px | 439–440 | 519–520 | 4 | 3 | 1440 | 1440 | 0 → 0 | sim |
| 1920px | 199–200 | 519–520 | 9 | 3 | 1920 | 1920 | 0 → 0 | sim |
| 2320px | 0 | 519–520 | 12 | 3 | 2321 (estouro) | 2320 | 2 → 0 | sim |
| 2560px | 0 | 519–520 | 12 | 3 | 2681 (estouro) | 2560 | 2 → 0 | sim |

- **Redimensionamento contínuo (depois):** 33 amostras de `1280px` a `2560px` em passos de 40px, para cada perfil, sem recarregar. Resultado: largura útil mínima `519px`, máxima `520px`, H1 no máximo `3` linhas, `0` estouros horizontais e `0` elementos cortados; em `2320px`, todos os blocos em `519–520px`.
- **Abertura direta via `file://` em `2560×987`:** ambos os perfis com os 6 blocos em `519–520px`, H1 em `3` linhas, `scrollWidth = clientWidth = 2560`, sem estouro, fontes carregadas (`Fraunces`).

## Foto do Hero em 2560px (observação para QA/PO)

- A imagem de Hero tem largura natural `600px` e é renderizada com `1279px` de largura (escala `2.13×`), em `1279×959px`.
- A legenda (`figcaption`) começa em `top: 1081px`, abaixo da dobra de `987px` em `2560×987` (excede a dobra em cerca de `94px`).
- Conforme o parecer técnico, **não alterei composição, recorte nem arte**; fica registrado para conferência visual do QA/PO e eventual decisão de escopo.

## Capturas

- **Pares antes/depois (página inteira):** `{before,after}-{atacado,varejo}-{1440,1920,2560}-full.jpg`
- **Detalhes dos 6 blocos afetados em 2560px:** `{before,after}-{atacado,varejo}-2560-detail-{hero,origem,atacado_logistica,varejo_logistica,depoimentos,faq}.jpg`
- **Dobra inicial 2560×987:** `{before,after}-{atacado,varejo}-2560x987-fold.jpg` e `after-{atacado,varejo}-2560x987-file.jpg` (via `file://`)
- **Regressão mobile/tablet/1280 (depois):** `after-{atacado,varejo}-{360,375,768,1280}-full.jpg`
- **Medições brutas:** `measurements-before.json`, `measurements-after.json`, `measurements-file-2560.json`
