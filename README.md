
```markdown
# Testes E2E com Cypress

Projeto de automação de testes end-to-end usando Cypress e TypeScript, com testes para o site [QA Playground](https://playwright-playground.com).

## Requisitos

- Node.js
- npm

## Instalação

```bash
npm install
```

## Executar os testes

Abrir o Cypress em modo interativo:

```bash
npx cypress open
```

Executar os testes em modo headless:

```bash
npx cypress run
```

## Estrutura do projeto

- `cypress/e2e/` — arquivos de teste
- `cypress/fixtures/` — dados usados nos testes
- `cypress/support/` — comandos e configuração de suporte
- `cypress.config.js` — configuração do Cypress e URL base
```