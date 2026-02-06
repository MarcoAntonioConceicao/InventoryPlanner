
# 📦 Inventory Planner

Sistema **WEB** para controle de **produtos**, **matérias-primas (estoque)** e **lista sugerida de produção (Production Plan)**, com priorização por **maior valor agregado**, desenvolvido como **teste prático técnico**.

O projeto segue arquitetura moderna com **API desacoplada**, persistência em banco relacional e interface web responsiva.

---

## 🛠️ Tecnologias Utilizadas

### Backend (API)
- **Quarkus**
- REST API
- Hibernate ORM + Panache
- Flyway (versionamento de banco)
- PostgreSQL
- Java 21

### Frontend (UI)
- **React**
- Vite
- Material UI (MUI)

### Infraestrutura
- Docker + Docker Compose
- PostgreSQL em container
- Build isolado e reproduzível

### Testes
- **Cypress** (E2E)

---

## 🖼️ Screenshots

![Production Plan](./screenshots/ProductionPlan.png)
![Products](./screenshots/Products.png)
![Edit Product (BOM)](./screenshots/EditProduct.png)

---

## 🏗️ Arquitetura

- **Backend**: API REST desenvolvida em Quarkus, responsável por regras de negócio, persistência e cálculo do Production Plan.
- **Frontend**: SPA em React consumindo a API.
- **Banco de Dados**: PostgreSQL.
- **Comunicação**: HTTP/JSON.

O projeto segue o conceito de **separação total entre front-end e back-end**.

---

## 🌐 Portas e URLs

### Backend + Banco (Docker)
- API: `http://localhost:8080`
- OpenAPI: `http://localhost:8080/q/openapi`
- Swagger UI: `http://localhost:8080/q/swagger-ui`
- PostgreSQL: `localhost:5432`

### Frontend (Vite)
- Aplicação Web: `http://localhost:5173`

---

## 📋 Pré-requisitos

- Docker Desktop + Docker Compose
- Node.js (LTS recomendado) + npm
- (Opcional) Java + Maven local

---

## ▶️ Como Executar o Projeto

### 1️⃣ Backend + Banco de Dados (Docker)

No diretório do backend:

```bash
cd backend/inventory-planner
docker compose up --build
```

A API estará disponível em:
```
http://localhost:8080
```

Para parar os containers:

```bash
docker compose down
```

---

### 2️⃣ Frontend (Vite)

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

Aplicação disponível em:
```
http://localhost:5173
```

> ⚠️ O frontend deve estar configurado para consumir a API em `http://localhost:8080`.

---

## 🧪 Testes (Cypress)

### Executar testes em modo headless

Com backend e frontend rodando:

```bash
npx cypress run
```

### Executar testes em modo interativo (GUI)

```bash
npx cypress open
```

---

## ✅ Funcionalidades Implementadas

### Backend (API)

- **RF001** – CRUD de Produtos
- **RF002** – CRUD de Matérias-Primas
- **RF003** – Associação Produto x Matérias-Primas (BOM)
- **RF004** – Consulta de Production Plan com priorização por maior valor

### Frontend (UI)

- **RF005** – CRUD de Produtos
- **RF006** – CRUD de Matérias-Primas
- **RF007** – Edição do BOM dentro do cadastro de produtos
- **RF008** – Tela de Production Plan com:
  - Lista sugerida de produção
  - Quantidade por produto
  - Valor total
  - Botão de atualização

---

## 🧾 Requisitos Técnicos Atendidos

### Requisitos Não Funcionais

- **RNF001** – Sistema WEB compatível com Chrome, Firefox e Edge
- **RNF002** – Arquitetura baseada em API (back-end desacoplado)
- **RNF003** – Interface responsiva
- **RNF004** – Persistência em banco relacional (PostgreSQL)
- **RNF005** – Backend desenvolvido com framework moderno (Quarkus)
- **RNF006** – Frontend desenvolvido em React
- **RNF007** – Código, banco e nomenclaturas em inglês

### Requisitos Funcionais

Todos os requisitos funcionais RF001 a RF008 foram implementados conforme especificação.

---

## 🛠️ Troubleshooting

### Porta já em uso

- **8080**: alterar mapeamento da API no `docker-compose.yml`
- **5432**: alterar mapeamento do PostgreSQL (ex.: `5433:5432`)

### Rebuild completo do backend

```bash
docker compose down
docker compose build --no-cache
docker compose up
```

---

## 📄 Licença

Projeto desenvolvido **exclusivamente para fins de teste prático técnico**.
