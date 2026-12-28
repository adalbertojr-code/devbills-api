import type { FastifyReply, FastifyRequest } from "fastify";
import { getUserId } from "../../config/auth";
import { prisma } from "../../config/prisma";
import { listTransactionsSchema } from "../../schemas/transaction.schema";

export async function getCategorySummary(request: FastifyRequest, reply: FastifyReply) {
  const parsed = listTransactionsSchema.safeParse(request.query);

  if (!parsed.success) {
    return reply.status(400).send({ erro: "Informe month e year" });
  }

  const { month, year } = parsed.data;
  const userId = await getUserId(request);

  const inicio = new Date(year, month - 1, 1);
  const fim = new Date(year, month, 1);

  const transactions = await prisma.transaction.findMany({
    where: { userId, date: { gte: inicio, lt: fim } },
    include: { category: true },
  });

  const porCategoria = new Map<string, { categoria: string; tipo: string; total: number }>();

  for (const t of transactions) {
    const chave = t.categoryId;
    const atual = porCategoria.get(chave) ?? {
      categoria: t.category.name,
      tipo: t.type,
      total: 0,
    };
    atual.total += t.amount;
    porCategoria.set(chave, atual);
  }

  const resumo = [...porCategoria.values()].sort((a, b) => b.total - a.total);

  return reply.send({ resumo });
}