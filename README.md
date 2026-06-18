# Sistema de Cadastro e Autenticação de Usuários

Projeto desenvolvido para a disciplina de **Desenvolvimento de Software para Web** (ULBRA Palmas), com base nos conceitos de formulários, validação e requisições HTTP em React.

## 🔗 Deploy

- **Frontend (online):** `https://cadastro-autenticacao-react.vercel.app`
- **Backend (online):** `https://cadastro-backend-w7br.onrender.com`

> Substitua os links acima após realizar o deploy (veja a seção "Como fazer o deploy" abaixo).

## 📁 Estrutura do projeto

```
/Frontend   → Aplicação React (Vite + React Hook Form + Axios + Context API)
/Backend    → API REST (Node.js + Express + SQLite)
```

## ✨ Funcionalidades

- Cadastro de usuários (Nome, E-mail, Senha e Confirmação de Senha)
- Validação de dados no **frontend** (React Hook Form) e no **backend** (Express)
- Login de usuários com senha criptografada (bcrypt)
- Sessão do usuário gerenciada via **Context API** (`AuthContext`)
- Rotas protegidas (somente usuários autenticados acessam `/usuarios`)
- Listagem de usuários cadastrados com **paginação**
- Tratamento de erros explícito em blocos `try/catch` com Axios
- Persistência de dados em banco **SQLite**

## 🚀 Como executar localmente

### Pré-requisitos

- Node.js versão **22.5 ou superior** (o backend usa o módulo nativo `node:sqlite`)

### 1. Backend

```bash
cd Backend
npm install
npm run start
```

O servidor inicia em `http://localhost:3001`.

### 2. Frontend

Em outro terminal:

```bash
cd Frontend
npm install
npm run dev
```

A aplicação abre em `http://localhost:5173` (ou outra porta indicada pelo Vite).

> Caso o backend esteja em outra URL, crie um arquivo `.env` no Frontend baseado em `.env.example` e defina `VITE_API_URL`.

## 🧪 Testando os endpoints da API

| Método | Rota                     | Descrição                                  |
|--------|--------------------------|---------------------------------------------|
| POST   | `/api/auth/cadastro`     | Cadastra um novo usuário                     |
| POST   | `/api/auth/login`        | Autentica um usuário existente               |
| GET    | `/api/auth/usuarios`     | Lista usuários cadastrados (paginado)        |

Exemplo de cadastro via curl:

```bash
curl -X POST http://localhost:3001/api/auth/cadastro \
  -H "Content-Type: application/json" \
  -d '{"nome":"Maria Silva","email":"maria@teste.com","senha":"12345678","confirmarSenha":"12345678"}'
```

## 🌐 Como fazer o deploy

### Backend (sugestão: Render)

1. Crie uma conta em https://render.com
2. Clique em **New > Web Service** e conecte este repositório
3. Configure:
   - **Root Directory:** `Backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm run start`
   - **Runtime:** Node 22+
4. Após o deploy, copie a URL gerada (ex: `https://meu-backend.onrender.com`)

> ⚠️ Bancos SQLite em serviços como o Render não persistem entre deploys (sistema de arquivos efêmero). Para fins acadêmicos isso é aceitável, mas para persistência real considere um disco persistente ou um banco gerenciado (Postgres, etc.).

### Frontend (sugestão: Vercel ou Netlify)

1. Crie uma conta em https://vercel.com (ou https://netlify.com)
2. Importe este repositório, configurando:
   - **Root Directory:** `Frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Adicione a variável de ambiente `VITE_API_URL` com a URL do backend (ex: `https://meu-backend.onrender.com`)
4. Após o deploy, copie a URL gerada e atualize este README

## 🛠️ Tecnologias utilizadas

- **Frontend:** React, Vite, React Router, React Hook Form, Axios, Context API
- **Backend:** Node.js, Express, bcryptjs, SQLite (`node:sqlite`)

## 📌 Possíveis melhorias futuras

- Autenticação com JWT
- Validação com Zod no backend e frontend
- Testes automatizados (Jest, Vitest)
- Edição e exclusão de usuários
