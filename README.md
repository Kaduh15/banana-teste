# Agent Team Template

Template de processo e automação para um time de 6 agentes de IA operando via **GitHub Issues, Sub-issues, Labels, Pull Requests e GitHub Projects v2**, com design no **Penpot** e execução no **OpenBot**.

Este repositório não impõe stack de aplicação: ele entrega o esqueleto de governança, os templates de issues/PRs, o workflow de sincronização com o Project e os prompts dos agentes. A stack e o código entram depois, conduzidos por PO → Designer → Tech Lead → Devs → QA → Code Review.

## Time

| Agente | Papel | Limites principais |
| :--- | :--- | :--- |
| **PO** | Refina escopo, cria a Issue Pai e valida escopo/visual com você | Não escreve código, não desenha no Penpot, não avança sem seu OK |
| **Designer** | Cria telas, fluxos, estados, Design System e Tokens no Penpot | Não aprova escopo sozinho, não edita código |
| **Tech Lead** | Arquitetura, contratos, Sub-issues, Code Review e escalonamentos | Não edita código, não faz merge |
| **Dev Back** | APIs, banco e testes | Não faz merge, não define arquitetura, não atua no front |
| **Dev Front** | Interfaces seguindo o Design System/Tokens do Penpot | Não faz merge, não altera o Design System, não atua no back |
| **QA** | Valida critérios de aceite, testes e fidelidade visual | Não corrige código, não faz Code Review de arquitetura |

## Fluxo

```mermaid
flowchart TD
    User["Você (Usuário)"] <-->|"1 pergunta por vez (ask_user)"| PO["PO (status:backlog)"]
    PO <-->|"Ciclo visual (status:design)"| Designer["Designer (Penpot)"]
    PO -->|"OK escopo + visual"| TL["Tech Lead (status:architecture)"]
    TL -->|"Cria Sub-issues (status:ready)"| Devs["Dev Back / Dev Front (status:in-progress)"]
    Devs -->|"Abre PR para dev (status:qa)"| QA["QA"]
    QA -->|"Reprova 1x ou 2x (status:changes-requested)"| Devs
    QA -->|"Reprova 3x (escalate:tech-lead + blocked)"| TL
    QA -->|"Aprova (status:review)"| TL
    TL -->|"Reprova Code Review (status:changes-requested)"| Devs
    TL -->|"Aprova Code Review (status:awaiting-merge)"| User
```

1. **PO** conversa com você (uma pergunta por vez) e cria a Issue Pai em `status:backlog` + `role:po`.
2. **Designer** monta telas/fluxos/estados e Design System/Tokens no Penpot; o PO valida com você até o OK final (`status:design`).
3. **Tech Lead** define arquitetura/contrato (`status:architecture`), cria as Sub-issues (`status:ready` + `role:backend`/`role:frontend`) e move a Issue Pai para `status:in-progress`.
4. **Devs** puxam suas Sub-issues, criam branch a partir de `dev`, codificam, rodam checks e abrem PR para `dev` com `Closes #<sub-issue>` (`status:qa` + `role:qa`).
5. **QA** testa o PR antes do Tech Lead. Aprova (`status:review` + `role:tech-lead`) ou reprova (`status:changes-requested` + `qa-retry:1/2`). Na 3ª reprovação, para o loop e escala (`escalate:tech-lead` + `blocked`).
6. **Tech Lead** faz Code Review sem editar código. Se reprovar, devolve para `status:changes-requested`; o Dev corrige e o card volta para `status:qa`. Se aprovar, move para `status:awaiting-merge` e libera para você revisar e fazer o merge final.
7. Ao mergear o PR em `dev`, o workflow fecha a Sub-issue e move para `status:done`. Quando todas as Sub-issues da Issue Pai estiverem concluídas, o workflow comenta na Issue Pai para a validação ponta a ponta.

## Labels e colunas do Project

| Label | Coluna | Responsável | Próximo estado |
| :--- | :--- | :--- | :--- |
| `status:backlog` | Backlog | `role:po` | `status:design` + `role:designer` |
| `status:design` | Design | `role:designer` | `status:architecture` + `role:tech-lead` |
| `status:architecture` | Arquitetura | `role:tech-lead` | Sub-issues `status:ready`; pai `status:in-progress` |
| `status:ready` | Ready | `role:backend` / `role:frontend` | `status:in-progress` |
| `status:in-progress` | In Progress | Dev | `status:qa` + `role:qa` |
| `status:qa` | QA | `role:qa` | `status:review` + `role:tech-lead` ou `status:changes-requested` |
| `status:review` | Code Review | `role:tech-lead` | `status:awaiting-merge` ou `status:changes-requested` |
| `status:changes-requested` | Em Correção | Dev | `status:qa` + `role:qa` |
| `status:awaiting-merge` | Aguardando Merge | Você | `status:done` (merge/close) |
| `status:done` | Done | — | — |

Labels auxiliares: `role:po`, `role:designer`, `role:tech-lead`, `role:backend`, `role:frontend`, `role:qa`, `blocked`, `escalate:tech-lead`, `qa-retry:1`, `qa-retry:2`.

## Estrutura

```text
.
├── AGENTS.md                     # protocolo global do time
├── docs/                         # artefatos de PO, Designer, Tech Lead e ADRs
├── .github/ISSUE_TEMPLATE/       # Issue Pai, Sub-issue e Bug do QA
├── .github/PULL_REQUEST_TEMPLATE.md
├── .github/workflows/            # project-sync + CI mínima
├── scripts/
│   ├── bootstrap-github.sh       # configura labels, Project, secret e branches
│   └── check.sh                  # validação local usada no CI
└── openbot/agents/<papel>/       # prompts e metadados dos 6 agentes
```

## Como aplicar em um projeto novo

1. Crie o repositório a partir deste template (ou copie os arquivos) e clone localmente.

   > **Atenção:** o GitHub copia apenas a branch padrão (`main`); a branch `dev` não vem junto. **Não crie a `dev` pelo botão “Initialize branch” do GitHub UI** — isso cria uma branch órfã, sem histórico compartilhado com `main`, e gera erro de *unrelated histories* em merges/PRs. Deixe o `bootstrap-github.sh` criar a `dev` a partir da `main` (passo 3) ou crie manualmente a partir da `main`.

2. Autentique o GitHub CLI com os escopos necessários:

   ```bash
   gh auth login   # escopos: repo, project, workflow
   ```

3. Na raiz do projeto, rode o bootstrap do GitHub com um token dedicado em `PROJECT_TOKEN`:

   ```bash
   PROJECT_TOKEN=<pat> ./scripts/bootstrap-github.sh --owner <owner> --repo <repo>
   ```

   Para testes locais, é possível usar o token do próprio `gh auth` (precisa ter o escopo `project`):

   ```bash
   ./scripts/bootstrap-github.sh --owner <owner> --repo <repo> --allow-gh-token
   ```

   O script cria/atualiza as labels, cria o Project v2 com as 10 colunas do campo `Status`, garante a view de board **Kanban**, vincula o Project ao repositório, define a variável `PROJECT_NUMBER`, valida o token e grava o secret `PROJECT_TOKEN`, cria a branch `dev` e tenta proteger `main` e `dev`.

   Opções úteis: `--project-title "Meu Projeto"`, `--dry-run`, `--allow-gh-token`, `--no-secret`, `--no-protect`.

4. Crie (ou ajuste) os 6 agentes no OpenBot com os prompts e metadados de `openbot/agents/`. Veja `openbot/README.md`.
5. Envie a ideia inicial ao PO e acompanhe o fluxo pelas Issues e pelo Project.

## Padrão de commits

Todo commit deve ter **título + corpo descritivo**:

```text
<tipo>(<escopo>): <título curto>

<descrição detalhada: o que mudou e por quê>

- <detalhes relevantes>
- <impacto, decisões ou observações>
```

- **Título:** Conventional Commits (`feat`, `fix`, `chore`, `refactor`, `test`, `docs`, `style`, `perf`, `build`, `ci`), no imperativo, curto (até ~72 caracteres), sem ponto final.
- **Corpo obrigatório:** separado do título por uma linha em branco, explicando o que foi alterado, o motivo, o impacto e decisões relevantes. Pode usar bullets.
- **Rodapé opcional:** `Refs #<ID>` para referenciar a Sub-issue. O fechamento continua sendo pela PR com `Closes #<sub-issue>`, não no commit.

Exemplo:

```text
feat(orders): add POST /orders endpoint

Implementa a criação de pedidos com validação de itens e persistência
no banco, seguindo o contrato de docs/03-architecture.md.

- Valida payload e retorna 400 VALIDATION_ERROR
- Persiste o pedido com status PENDING
- Adiciona testes de integração para sucesso, 400 e 401

Refs #18
```

## Validação local

```bash
./scripts/check.sh
```

Valida arquivos obrigatórios, YAMLs, sintaxe dos scripts e ausência de referências específicas de projeto.

## Token do Project (`PROJECT_TOKEN`)

O `GITHUB_TOKEN` padrão do Actions **não** consegue alterar Projects v2. O workflow `project-sync.yml` usa o secret `PROJECT_TOKEN` para:

- adicionar issues ao Project e atualizar a coluna `Status`;
- adicionar/remover labels e papéis nas issues;
- fechar issues vinculadas quando o PR é mergeado em `dev`.

Opções de token:

- **PAT clássico dedicado (mais simples):** GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token. Escopos: `repo` e `project` (e `read:org` se o Project for de uma organização).
- **GitHub App:** token de instalação com Projects (read/write), Issues (read/write), Pull requests (read/write) e Contents (read).
- **Token do `gh auth`:** só com `--allow-gh-token`; o script verifica se o token tem o escopo `project`. Não é recomendado para produção por ser um token pessoal amplo.

O script valida o token (acesso ao repositório e leitura do Project) antes de gravá-lo como secret. Se o secret já existir e você não informar `PROJECT_TOKEN`, ele é mantido. Se o `PROJECT_TOKEN` do Actions não tiver permissão no Project, o workflow falha com uma mensagem explícita pedindo para revisar as permissões.

## Observações

- **Project e template:** o GitHub não copia um Project v2 ao criar um repositório a partir do template. Rode o `bootstrap-github.sh` em cada projeto novo para criar labels, Project, view Kanban, variável/secret e branch `dev`.
- **Branch `dev`:** deve ser criada a partir de `main` (o bootstrap faz isso). Nunca use “Initialize branch” no GitHub UI para criar `dev`, pois gera histórico desconectado.
- **PRs vão para `dev`:** o `project-sync.yml` processa apenas PRs com base em `dev`. PRs de release `dev → main` são ignorados pelo sync. Como o GitHub só fecha issues automaticamente em merges para a branch padrão, o workflow fecha as issues vinculadas via `Closes #N` quando o PR é mergeado em `dev`.
- **Merge final é seu:** nenhum agente faz merge. O Tech Lead aprova o Code Review e move para `status:awaiting-merge`.
- **Modelo gratuito:** se qualquer agente cair no fallback `opencode/deepseek-v4.1-flash-free`, ele deve parar e avisar, sem editar código, Penpot ou Issues.

## Troubleshooting — históricos desconectados entre `main` e `dev`

Sintoma: `git merge`/PR acusa *unrelated histories* ou `gh api repos/<owner>/<repo>/compare/main...dev` retorna “No common ancestor”.

1. Confira se as árvores são idênticas:
   ```bash
   git fetch origin
   git diff --stat origin/main origin/dev
   ```
2. Se o diff estiver vazio (nenhum conteúdo exclusivo em `dev`), aponte `dev` para `main`:
   ```bash
   git push --force-with-lease origin main:dev
   git fetch origin
   git branch -f dev origin/dev 2>/dev/null || git branch dev --track origin/dev
   ```
3. Se `dev` tiver commits exclusivos, faça merge manual preservando o histórico:
   ```bash
   git checkout dev
   git merge main --allow-unrelated-histories
   git push origin dev
   ```
   (ou cherry-pick dos commits necessários para uma branch criada a partir de `main`).
