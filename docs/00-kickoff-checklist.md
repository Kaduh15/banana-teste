# Checklist de Kick-off Técnico

Use este checklist antes das primeiras linhas de código. O kick-off só termina com os quatro artefatos finais preenchidos.

## 1. Escopo, Regras de Negócio e Critérios de Aceite (PO + Time Técnico)

- [ ] Problema e público-alvo validados.
- [ ] Fronteira do MVP congelada (o que entra e o que fica fora).
- [ ] Histórias fatiadas por fluxo (vertical slices), não por camada.
- [ ] Critérios de aceite objetivos (`Given/When/Then`).
- [ ] Regras críticas mapeadas: permissões, cálculos, limites, integrações e falhas.

## 2. Fluxos de Interface e Estados de Tela (Designer + PO + Frontend)

- [ ] Arquivo/páginas do Penpot criados, com página exclusiva de Design System e Tokens.
- [ ] Fluxos principais desenhados e validados com o usuário pelo PO.
- [ ] Estados previstos: `loading`, `empty`, `error`, `success`.
- [ ] Responsividade e dispositivos prioritários definidos.
- [ ] Acessibilidade básica (contraste, foco, navegação por teclado, labels).

## 3. Arquitetura, Dados e Contratos de API (Tech Lead)

- [ ] Estilo arquitetural definido (padrão: monolito modular por feature).
- [ ] Stack e versões travadas.
- [ ] Modelagem inicial de dados, chaves, índices e estratégia de migrations.
- [ ] Contratos de API documentados antes do código paralelo (request/response/erros).
- [ ] Padrão único de erro definido.
- [ ] Autenticação e autorização definidas.
- [ ] ADRs leves registradas em `docs/adr/`.

## 4. Repositório, Git e Padrões de Código

- [ ] Repositório com estrutura modular por feature/domínio.
- [ ] Branches `main` e `dev` configuradas e protegidas.
- [ ] `project-sync.yml` ativo e Project v2 sincronizando labels/colunas.
- [ ] Conventional Commits com título + corpo descritivo e template de PR combinados.
- [ ] Lint, formatador, typecheck e testes rodando localmente e no CI.

## 5. Ambiente Reproduzível e Observabilidade Inicial

- [ ] `.env.example` atualizado com todas as variáveis necessárias.
- [ ] Setup local em poucos comandos (docker-compose ou script equivalente).
- [ ] Seed/fixtures de teste disponíveis.
- [ ] Ambientes local, staging/homologação e produção definidos.
- [ ] Definition of Done acordada e visível.

## Saída obrigatória do Kick-off (Sinal Verde para Codar)

- [ ] Backlog do MVP priorizado com critérios de aceite na coluna Ready/Backlog.
- [ ] Schema do banco + contratos dos primeiros endpoints acessíveis para Front e Back.
- [ ] Repositório base rodando localmente na máquina de todos os integrantes.
- [ ] Primeira fatia vertical atribuída com prazo curto de validação ponta a ponta.
