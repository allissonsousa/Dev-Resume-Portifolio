<h1 align="center">Allisson Sousa | Portfólio</h1>

<p align="center">
  <a href="https://allissonsousa.github.io/Dev-Resume-Portifolio/">Acessar o portfólio</a>
</p>

## Olá, eu sou o Allisson! 👋

Sou analista de QA e desenvolvedor. Em QA, foco em automação de testes, testes e2e e documentação de testes. Como desenvolvedor, crio sites e sistemas web com PHP, JavaScript, React, Node e Vue. Também desenvolvo sistemas agênticos de automação com Python, LLM, RAG e MCP, e fiz um ano de estágio em análise de dados e suporte de sistemas.

- 🔭 Fundador e desenvolvedor na Aspixel Web Technology
- ⚡ Curiosidade: sou músico e jogo LOL no meu tempo livre

## Tecnologias

- **QA:** Playwright, Cypress, Postman
- **IA e automação:** Python, LLM, RAG, MCP
- **Desenvolvimento:** PHP, JavaScript, React, Vue, Node.js, Java
- **DevOps:** Azure DevOps, noções de CI/CD no Azure e de Kubernetes
- **Dados:** SQL, MySQL, MongoDB, Power BI, Excel

## Sobre este projeto

Feito com React 19, Vite, Framer Motion e CSS Modules.

```
src/
  components/layout     cabeçalho, rodapé e redes sociais fixas
  components/sections   uma seção da página por arquivo
  components/ui         peças reutilizáveis
  data                  textos, projetos, skills e experiências
  hooks                 seção ativa e efeito de digitação
  services              envio do formulário de contato
e2e/                    testes Playwright
```

Para atualizar o conteúdo do site, edite os arquivos em `src/data`.

## Como rodar

```bash
npm install
npm run dev
```

## Testes

```bash
npx playwright install chromium   # só na primeira vez
npm run test:e2e
```

A suíte roda em desktop e mobile. O envio do formulário é simulado, então nenhum e-mail é disparado.
