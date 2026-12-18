# 03 — Arquitetura e Contratos

> Preenchido pelo **Tech Lead** (`role:tech-lead`). Nenhuma decisão deve ficar aberta para os Devs antes de criar as Sub-issues.

## Contexto

- **Projeto:**
- **Issue Pai:** #
- **Documentos relacionados:** `docs/01-mvp-scope.md`, `docs/02-ui-flows.md`
- **Penpot / Design System:**

## Stack e Versões

| Camada | Tecnologia | Versão | Observações |
| :--- | :--- | :--- | :--- |
| Linguagem | | | |
| Frontend | | | |
| Backend | | | |
| Banco de dados | | | |
| ORM / query builder | | | |
| Testes | | | |
| Lint / formatação | | | |

## Estilo Arquitetural

- Padrão escolhido (padrão: monolito modular por feature/domínio):
- Justificativa curta:
- O que explicitamente NÃO será feito agora (ex.: microserviços, filas, abstrações prematuras):

## Estrutura de Pastas

```text
src/
├── features/
│   └── <feature>/
│       ├── ...
└── shared/
```

## Modelo de Dados

### Entidades

| Entidade | Campos | Chaves / índices | Observações |
| :--- | :--- | :--- | :--- |
| | | | |

### Relacionamentos

- 

### Migrations e Seed

- Estratégia de migrations:
- Seed/fixtures:

## Contratos de API

### Padrão de erro

```json
{ "code": "VALIDATION_ERROR", "message": "Mensagem legível", "details": [] }
```

### Endpoints

#### `METHOD /path`

- **Objetivo:**
- **Autenticação / autorização:**
- **Request:**
  ```json
  {}
  ```
- **Response de sucesso:** status e corpo
- **Erros:** status, `code` e quando ocorrem
- **Regras de negócio relacionadas:**

## Autenticação e Autorização

- Estratégia:
- Expiração/renovação:
- Onde a permissão é validada:

## Decisões Arquiteturais (ADRs)

| ADR | Título | Status |
| :--- | :--- | :--- |
| `docs/adr/0001-...md` | | aceita |

## Quebra em Sub-issues

| Sub-issue | Papel | Objetivo | Depende de |
| :--- | :--- | :--- | :--- |
| # | `role:backend` | | |
| # | `role:frontend` | | |

## Perguntas Abertas

> Deve estar vazio antes de mover a Issue Pai para `status:in-progress` e criar as Sub-issues em `status:ready`.

- Nenhuma.
