# DevBills API

API de controle financeiro pessoal construída com TypeScript, Fastify, Prisma e PostgreSQL, no módulo de TypeScript backend do DevClub.

## O que a API faz

- Categorias globais prontas de receita e despesa, plantadas na primeira inicialização.
- Criar transação com descrição, valor, data, categoria e tipo.
- Listar transações por mês e ano.
- Resumo do mês com entradas, saídas e saldo.
- Deletar transação, com proteção para não apagar transação de outro usuário.
- Validação de entrada com Zod.

## Tecnologias

TypeScript, Fastify, Prisma, PostgreSQL, Zod e Biome.

## Como rodar

1. Suba um PostgreSQL local, por exemplo com Docker.
2. Copie `.env.example` para `.env` e ajuste a `DATABASE_URL`.
3. Instale as dependências com `npm install`.
4. Crie as tabelas com `npx prisma migrate dev`.
5. Rode com `npm run dev`. A API sobe em `http://localhost:3333`.

## Rotas

- `GET /api/categories`
- `POST /api/transactions`
- `GET /api/transactions?month=12&year=2026`
- `GET /api/transactions/summary?month=12&year=2026`
- `DELETE /api/transactions/:id`
- `GET /api/users/info`

## Exemplo de resposta

Resposta do resumo do mês:

```json
{
  "entradas": 3500,
  "saidas": 200.5,
  "saldo": 3299.5
}
```

Exemplo de transação criada:

```json
{
  "descricao": "Mercado",
  "valor": 200.5,
  "data": "2026-12-10",
  "categoria": "Alimentação",
  "tipo": "despesa"
}
```

## Autor

Adalberto Domingos da Costa Júnior, AI Engineer em especialização.
