# Cadastro de Usuarios

Projeto full stack para cadastro e gerenciamento de usuarios com frontend em React e backend em Node/Express. A aplicacao possui tela de cadastro, tela de listagem e opcao de deletar usuarios, com layout moderno feito com Grid e Flex.

## Destaques
- CRUD completo no backend com Express + Prisma + MongoDB Atlas
- Interface em React com React Router, Styled Components e Axios
- Listagem responsiva com Grid e cards em Flex
- Fluxo simples: cadastrar, visualizar e excluir usuarios

## Stack
**Frontend**
- React + Vite
- React Router DOM
- Styled Components
- Axios

**Backend**
- Node.js (ESM)
- Express
- Prisma ORM
- MongoDB Atlas

## Estrutura do projeto
- `frontend/` aplicacao React
- `backend/` API REST + Prisma

## Rotas do frontend
- `/` tela de cadastro de usuarios
- `/lista-de-usuarios` lista com opcao de excluir

## Rotas da API
Base URL: `http://localhost:3000`
- `GET /usuarios` listar usuarios
- `POST /usuarios` criar usuario
- `PUT /usuarios/:id` atualizar usuario
- `DELETE /usuarios/:id` deletar usuario

### Exemplo de payload (POST/PUT)
```json
{
  "name": "Ana",
  "age": 25,
  "email": "ana@email.com"
}
```

## Como rodar localmente
### Backend
```bash
cd backend
npm install
```

Crie um arquivo `.env` com a sua conexao do MongoDB Atlas:
```
DATABASE_URL="mongodb+srv://USER:PASSWORD@cluster.mongodb.net/DBNAME"
```

Gere o Prisma Client e rode a API:
```bash
npx prisma generate
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

O Vite vai mostrar a URL local no terminal. Mantenha o backend rodando na porta `3000`.

## Configuracao da API no frontend
Se mudar a porta do backend, ajuste a baseURL em `frontend/src/services/api.js`.

## Observacoes
- No MongoDB Atlas, libere seu IP em Network Access se necessario.
- O schema Prisma usa o modelo `User` com `name`, `age` e `email`.
