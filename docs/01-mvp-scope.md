# 01 — Escopo do MVP

> Preenchido pelo **PO** (`role:po`). Não inclui decisões de stack, banco ou arquitetura.

## Projeto

- **Nome:** Casa da Banana Dourada — Landing Page Híbrida (Atacado e Varejo)
- **Issue Pai:** #2
- **Data:** 2026-12-18
- **Status:** aprovado pelo usuário

## Problema e Contexto

Um comerciante de bananas que atende tanto compradores de atacado (mercados, sacolões, padarias e restaurantes) quanto clientes de varejo da região precisa de uma Landing Page clara para apresentar suas variedades, informar pontos de maturação e condições de entrega/retirada, e converter interessados diretamente em pedidos ou cotações pelo WhatsApp, sem confundir os dois públicos.

## Público-alvo

- **Atacado (B2B):** donos e compradores de mercados, hortifrutis, sacolões, padarias e restaurantes da região que compram em caixas/lotes e buscam entrega programada e cotação do dia.
- **Varejo (B2C):** consumidores finais da região que compram por quilo ou penca, com retirada no local ou delivery local.

## Escopo do MVP (o que ENTRA)

- **Identidade e tom:** marca fictícia realista (**Casa da Banana Dourada**), com visual fresco, acolhedor e vibrante, responsiva (mobile-first e desktop).
- **Cabeçalho e Hero:** proposta de valor clara para atacado e varejo, com atalhos diretos para o catálogo e contato via WhatsApp.
- **Alternador de perfil (Atacado / Varejo):** controle interativo na página que adapta unidades (caixas vs. kg/penca), exibição de preço/cotação, regras de logística e mensagens prontas do WhatsApp.
- **Catálogo de variedades in natura:** Banana Nanica, Banana Prata, Banana Maçã, Banana Da Terra e Banana Ouro, destacando os pontos de maturação disponíveis (`Verde`, `De vez` e `Madura`).
- **Política de preços e pedido mínimo:**
  - **Varejo:** preço de referência por kg/penca e indicação de pedido mínimo simples.
  - **Atacado:** pedido por caixa / faixa de volume (ex.: a partir de 1 caixa) com "Cotação do dia no WhatsApp" (sem valores fixos em reais para atacado).
- **Conversão via WhatsApp (1 clique):** botões nos cartões de produto e nas chamadas principais que abrem o WhatsApp com mensagem pré-preenchida contendo o perfil selecionado (`Atacado` ou `Varejo`) e a variedade clicada, além da exibição visível do número de telefone para apoio.
- **Blocos de confiança e conversão:** Diferenciais (ponto de maturação controlado, colheita recente), "Como pedir em 3 passos", Entrega regional no atacado e retirada/delivery local no varejo, Depoimentos (B2B e B2C), FAQ curto e Rodapé com endereço/horário fictícios e contato.

## Fora de Escopo (o que NÃO entra)

- Carrinho de compras com pagamento/checkout online.
- Cadastro, login ou área logada de cliente.
- Painel administrativo ou CMS para edição dinâmica de catálogo/preços.
- Integração com estoque em tempo real ou cálculo automático de frete.
- Produtos derivados ou combos fora das 5 variedades in natura definidas.

## Histórias / Fluxos

### História 1 — Alternar perfil de compra (Atacado vs. Varejo)

**Como** visitante da Landing Page, **quero** alternar entre o modo Atacado e o modo Varejo, **para** ver unidades, preços/cotações e condições de entrega adequadas ao meu tipo de compra.

**Critérios de aceite (Given/When/Then):**

- **Dado** que o visitante acessou a Landing Page
- **Quando** alternar o seletor de perfil entre `Atacado` e `Varejo`
- **Então** o catálogo e os blocos de condição devem atualizar exibindo caixas + "Cotação do dia no WhatsApp" no modo Atacado, ou kg/penca + preço de referência no modo Varejo.

**Estados e erros esperados:**

- Carregando: não aplicável (conteúdo estático no MVP).
- Vazio: não aplicável (todas as 5 variedades ficam visíveis nos dois modos).
- Erro: se um script de alternância falhar, ambos os perfis devem permanecer acessíveis por fallback legível ou navegação direta ao WhatsApp.
- Sucesso: alternância imediata refletida nos rótulos de unidade, preço/cotação e mensagem do WhatsApp.

### História 2 — Solicitar pedido ou cotação em 1 clique pelo WhatsApp

**Como** comprador de atacado ou varejo, **quero** clicar no botão de uma variedade de banana, **para** abrir o WhatsApp com o meu perfil e o produto já preenchidos na mensagem.

**Critérios de aceite (Given/When/Then):**

- **Dado** que o visitante está no catálogo com o perfil `Atacado` ou `Varejo` ativo
- **Quando** clicar no botão de WhatsApp de uma variedade específica (ex.: Banana Prata)
- **Então** o link deve abrir o WhatsApp com texto pré-preenchido contendo o perfil escolhido e o nome da variedade.
- **Dado** que o aplicativo/WhatsApp Web não abra no dispositivo do visitante
- **Quando** ele procurar o contato próximo ao botão ou no rodapé
- **Então** o número de telefone/WhatsApp estará visível em texto legível para discagem ou cópia manual.

**Estados e erros esperados:**

- Carregando: não aplicável.
- Vazio: não aplicável.
- Erro: fallback com número visível em texto claro na área de contato e rodapé.
- Sucesso: abertura do link `wa.me` / WhatsApp com mensagem pronta correta.

### História 3 — Avaliar variedades, maturação, logística e dúvidas

**Como** visitante interessado em comprar bananas, **quero** consultar as variedades, pontos de maturação, regras de entrega/retirada, depoimentos e perguntas frequentes, **para** ter confiança antes de chamar no WhatsApp.

**Critérios de aceite (Given/When/Then):**

- **Dado** que o visitante navega pela Landing Page em celular (360px+) ou desktop (1280px+)
- **Quando** percorre o catálogo, diferenciais, passos do pedido, entrega/retirada, depoimentos e FAQ
- **Então** visualiza as 5 variedades (Nanica, Prata, Maçã, Da Terra e Ouro) com indicação dos pontos `Verde`, `De vez` e `Madura`, as regras distintas de entrega regional (atacado) e retirada/delivery local (varejo), sem quebra de layout e com navegação acessível por toque e teclado.

## Regras de Negócio e Restrições

- **Permissões/perfis:** página pública sem login; perfis `Atacado` e `Varejo` apenas adaptam a exibição na página e a mensagem do WhatsApp.
- **Limites e cálculos:** sem cálculo automático de frete ou valor final de carrinho; varejo exibe preço de referência e atacado exibe pedido mínimo por caixa com cotação sob consulta.
- **Integrações externas:** redirecionamento via link externo para WhatsApp com mensagem codificada.
- **Comportamento offline/falha:** caso o redirecionamento ao WhatsApp falhe, o número permanece visível na página.

## Riscos e Dependências

- Validação visual com o usuário após a entrega das telas e Design System no Penpot pelo Designer.

## Aprovação de Escopo

- [x] Escopo e critérios de aceite revisados pelo usuário (2026-12-18)
- [x] Pronto para seguir ao Design (`status:design` + `role:designer`)
