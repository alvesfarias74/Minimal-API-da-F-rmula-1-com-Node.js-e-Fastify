# 🏎️ Minimal API da Fórmula 1 com Node.js e Fastify

<p align="center">
  <img src="./assets/screenshot01.png" alt="Minimal API da Fórmula 1" width="900">
</p>

<p align="center">
  <img src="./assets/demo.gif" alt="Demonstração da API em funcionamento" width="900">
</p>

<p align="center">

![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?style=for-the-badge&logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Fastify](https://img.shields.io/badge/Fastify-5.x-000000?style=for-the-badge&logo=fastify&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-success?style=for-the-badge)

<br>

![GitHub last commit](https://img.shields.io/github/last-commit/alvesfarias74/Minimal-API-da-F-rmula-1-com-Node.js-e-Fastify?style=for-the-badge)
![GitHub repo size](https://img.shields.io/github/repo-size/alvesfarias74/Minimal-API-da-F-rmula-1-com-Node.js-e-Fastify?style=for-the-badge)
![GitHub language count](https://img.shields.io/github/languages/count/alvesfarias74/Minimal-API-da-F-rmula-1-com-Node.js-e-Fastify?style=for-the-badge)
![GitHub top language](https://img.shields.io/github/languages/top/alvesfarias74/Minimal-API-da-F-rmula-1-com-Node.js-e-Fastify?style=for-the-badge)
![GitHub stars](https://img.shields.io/github/stars/alvesfarias74/Minimal-API-da-F-rmula-1-com-Node.js-e-Fastify?style=for-the-badge)
![GitHub forks](https://img.shields.io/github/forks/alvesfarias74/Minimal-API-da-F-rmula-1-com-Node.js-e-Fastify?style=for-the-badge)

</p>

<p align="center">
  API REST desenvolvida com <strong>Node.js</strong>, <strong>TypeScript</strong> e <strong>Fastify</strong> durante o desafio da <strong>Digital Innovation One (DIO)</strong>.
</p>

---

# 📑 Índice

- [📖 Sobre o projeto](#-sobre-o-projeto)
- [🚀 Tecnologias utilizadas](#-tecnologias-utilizadas)
- [✨ Funcionalidades](#-funcionalidades)
- [📂 Estrutura do projeto](#-estrutura-do-projeto)
- [⚙️ Como executar o projeto](#️-como-executar-o-projeto)
- [📌 Endpoints](#-endpoints)
- [🏁 Equipes cadastradas](#-equipes-cadastradas)
- [👨‍🏎️ Pilotos cadastrados](#-pilotos-cadastrados)
- [📚 Conceitos praticados](#-conceitos-praticados)
- [⭐ Melhorias implementadas](#-melhorias-implementadas)
- [🎯 Próximas melhorias](#-próximas-melhorias)
- [📚 Aprendizados](#-aprendizados)
- [👨‍💻 Autor](#-autor)
- [🤝 Agradecimentos](#-agradecimentos)
- [📄 Licença](#-licença)

---

# 📖 Sobre o projeto

Este projeto foi desenvolvido durante o desafio **"Criando uma Minimal API da Fórmula 1 com Node.js e Fastify"**, promovido pela **Digital Innovation One (DIO)**.

O objetivo foi construir uma API REST utilizando **Node.js**, **TypeScript** e **Fastify**, aplicando conceitos fundamentais de desenvolvimento backend, criação de rotas HTTP, organização do código e tipagem estática.

Embora o desafio propusesse uma API simples, aproveitei a oportunidade para expandir o projeto, adicionando novas funcionalidades e organizando melhor a estrutura da aplicação, tornando-o mais próximo de um projeto utilizado no mercado.

Este repositório também faz parte do meu **portfólio de desenvolvimento backend**.

---

# 🚀 Tecnologias e Funcionalidades

| Tecnologia | Finalidade |
|------------|------------|
| Node.js | Ambiente de execução JavaScript |
| TypeScript | Tipagem estática |
| Fastify | Framework para APIs |
| TSX | Execução do TypeScript |
| CORS | Compartilhamento entre origens |

---

# 🎥 Demonstração

Abaixo está uma demonstração da API em execução.

<p align="center">
    <img src="assets/demo.gif" alt="Demonstração da API" width="900">
</p>

Também é possível visualizar algumas capturas de tela da aplicação na pasta **assets**.

---

# 📂 Estrutura do projeto

```text
NODE-F1/
│
├── .github/
│
├── assets/
│   ├── screenshot01.png
│   ├── endpoints.png
│   └── demo.gif
│
├── node_modules/
│
├── src/
│   └── server.ts
│
├── .env
├── .gitignore
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
```

---

# ⚙️ Como executar o projeto

## Clone o repositório

```bash
git clone https://github.com/alvesfarias74/Minimal-API-da-F-rmula-1-com-Node.js-e-Fastify.git
```

---

# 🧪 Testando a API

Você pode testar os endpoints utilizando qualquer cliente HTTP, como:

- Insomnia
- Postman
- Thunder Client (VS Code)

Exemplos de requisição:

```http
GET http://localhost:3333/drivers
```

```http
GET http://localhost:3333/drivers/1
```

```http
GET http://localhost:3333/teams
```

```http
GET http://localhost:3333/teams/2
```

---

## Entre na pasta

```bash
cd node-f1
```

## Instale as dependências

```bash
npm install
```

## Execute a aplicação

```bash
npm run dev
```

A aplicação será iniciada em:

```text
http://localhost:3333
```

---

# 📌 Endpoints

## Listar todos os pilotos

```http
GET /drivers
```

Resposta

```json
[
  {
    "id": 1,
    "name": "Max Verstappen",
    "team": "Red Bull Racing"
  }
]
```

---

## Buscar piloto por ID

```http
GET /drivers/:id
```

Exemplo

```http
GET /drivers/1
```

Resposta

```json
{
  "driver": {
    "id": 1,
    "name": "Max Verstappen",
    "team": "Red Bull Racing"
  }
}
```

---

## Listar todas as equipes

```http
GET /teams
```

Resposta

```json
[
  {
    "id": 1,
    "name": "McLaren",
    "base": "Woking",
    "country": "United Kingdom"
  }
]
```

---

## Buscar equipe por ID

```http
GET /teams/:id
```

Exemplo

```http
GET /teams/2
```

Resposta

```json
{
  "team": {
    "id": 2,
    "name": "Ferrari",
    "base": "Maranello",
    "country": "Italy"
  }
}
```

---

# 🏁 Equipes cadastradas

| ID | Equipe |
|---:|---------|
| 1 | McLaren |
| 2 | Ferrari |
| 3 | Mercedes |
| 4 | Red Bull Racing |
| 5 | Aston Martin |
| 6 | Alpine |
| 7 | Haas |
| 8 | Racing Bulls |
| 9 | Williams |
| 10 | Sauber |

---

# 👨‍🏎️ Pilotos cadastrados

| ID | Piloto | Equipe |
|---:|---------|---------|
| 1 | Max Verstappen | Red Bull Racing |
| 2 | Yuki Tsunoda | Red Bull Racing |
| 3 | Lewis Hamilton | Ferrari |
| 4 | Charles Leclerc | Ferrari |
| 5 | Lando Norris | McLaren |
| 6 | Oscar Piastri | McLaren |
| 7 | George Russell | Mercedes |
| 8 | Andrea Kimi Antonelli | Mercedes |
| 9 | Fernando Alonso | Aston Martin |
| 10 | Lance Stroll | Aston Martin |
| 11 | Pierre Gasly | Alpine |
| 12 | Franco Colapinto | Alpine |
| 13 | Esteban Ocon | Haas |
| 14 | Oliver Bearman | Haas |
| 15 | Liam Lawson | Racing Bulls |
| 16 | Isack Hadjar | Racing Bulls |
| 17 | Alexander Albon | Williams |
| 18 | Carlos Sainz | Williams |
| 19 | Nico Hülkenberg | Sauber |
| 20 | Gabriel Bortoleto | Sauber |

---

# 📚 Conceitos praticados

Durante o desenvolvimento deste projeto foram trabalhados conceitos importantes de desenvolvimento backend, tais como:

- Desenvolvimento de APIs REST
- Node.js
- Fastify
- TypeScript
- Rotas HTTP
- Métodos GET
- Parâmetros de rota
- Manipulação de requisições
- Respostas HTTP
- Status Code
- Interfaces TypeScript
- Estruturação de projetos
- Organização de código
- Middleware CORS

---

# ⭐ Melhorias implementadas

Além da proposta original da DIO, foram adicionadas diversas melhorias ao projeto:

- ✅ Inclusão das **10 equipes oficiais da Fórmula 1**.
- ✅ Inclusão dos **20 pilotos do grid**.
- ✅ Correção das informações das equipes (base e país).
- ✅ Endpoint para consulta de equipes por ID.
- ✅ Melhor organização da estrutura do projeto.
- ✅ Código padronizado em TypeScript.
- ✅ Documentação completa em README.
- ✅ Demonstração visual da API por meio de imagens e GIF.

---

# 🎯 Próximas melhorias

O projeto poderá evoluir futuramente com a implementação de:

- [ ] CRUD completo
- [ ] Banco de dados SQLite
- [ ] PostgreSQL
- [ ] Prisma ORM
- [ ] Swagger/OpenAPI
- [ ] Validação utilizando Zod
- [ ] Testes automatizados
- [ ] Docker
- [ ] Deploy na Render
- [ ] Filtro por equipe
- [ ] Busca por nome
- [ ] Documentação automática

---

# 📚 Aprendizados

Durante este desafio pude consolidar conhecimentos importantes sobre desenvolvimento backend utilizando **Node.js**, **Fastify** e **TypeScript**.

A implementação das melhorias propostas foi uma excelente oportunidade para praticar organização de código, tipagem, manipulação de rotas HTTP e documentação de projetos utilizando Markdown.

Este projeto representa mais um passo na construção do meu portfólio como desenvolvedor de software.

---

# 👨‍💻 Autor

## Francisco Alves Farias

Desenvolvedor em transição de carreira para a área de tecnologia, apaixonado por programação, educação e desenvolvimento de software.

**GitHub**

> https://github.com/alvesfarias74

**LinkedIn**

> https://www.linkedin.com/in/francisco-alves-farias-05590390/

---

# 🤝 Agradecimentos

Agradeço à **Digital Innovation One (DIO)** por disponibilizar conteúdos de alta qualidade e desafios práticos que permitem aplicar os conhecimentos adquiridos durante os cursos.

Também, à comunidade de desenvolvedores que compartilha conhecimento e incentiva o aprendizado contínuo.

---

---

## 🤝 Contribuições

Contribuições são sempre bem-vindas!

Caso tenha alguma sugestão ou encontre algum problema, fique à vontade para abrir uma **Issue** ou enviar um **Pull Request**.

---

## 📄 Licença

Este projeto está licenciado sob a licença **MIT**.

---

<div align="center">

### ⭐ Gostou do projeto?

Se este projeto foi útil para você, considere deixar uma ⭐ no repositório.

Isso ajuda o projeto a alcançar mais pessoas e incentiva a criação de novos conteúdos.

<br>

Desenvolvido com ❤️ por **Francisco Alves Farias**

</div>