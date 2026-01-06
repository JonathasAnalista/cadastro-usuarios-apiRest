# PrismaAtlas CRUD API

API Node.js simples e profissional para CRUD completo de usuarios usando
Express + Prisma + MongoDB Atlas. Foco em rotas limpas, handlers async e setup
rapido para rodar localmente.

## Destaques
- CRUD completo: criar, listar, atualizar e deletar
- Prisma como camada de dados sobre MongoDB Atlas
- ES modules e estrutura enxuta
- Pronto para evoluir com validacao e auth

## Tecnologias
- Node.js (ESM)
- Express
- Prisma ORM
- MongoDB Atlas

## Rotas
Base URL: `http://localhost:3000`

- `GET /usuarios` - listar usuarios
- `POST /usuarios` - criar usuario
- `PUT /usuarios/:id` - atualizar usuario
- `DELETE /usuarios/:id` - deletar usuario

### Exemplo de payload (POST/PUT)
```json
{
  "name": "Ana",
  "age": 25,
  "email": "ana@email.com"
}
```

## Como rodar
1) Instalar dependencias
```bash
npm install
```

2) Criar o `.env` com a string do MongoDB Atlas
```
DATABASE_URL="mongodb+srv://USER:PASSWORD@cluster.mongodb.net/DBNAME"
```

3) Gerar o Prisma Client
```bash
node .\node_modules\.bin\prisma.cmd generate
```

4) Subir o servidor
```bash
npm run dev
```

## Prisma Schema
Modelo usado neste projeto:
```prisma
model User {
  id    String @id @default(auto()) @map("_id") @db.ObjectId
  email String @unique
  name  String
  age   Int
}
```

## Observacoes
- Se o Atlas bloquear acesso, libere seu IP em Network Access.
- Em MongoDB local, ative replica set para usar Prisma.

## Ideias de evolucao
- Validacao de entrada com Zod
- Middleware de tratamento de erro
- Paginacao e filtros
- Docs com Swagger/OpenAPI
