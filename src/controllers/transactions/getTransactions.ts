import type { FastifyReply, FastifyRequest } from "fastify";
import { getUserId } from "../../config/auth";
import { prisma } from "../../config/prisma";
import { listTransactionsSchema } from "../../schemas/transaction.schema";

export async function getTransactions(request: FastifyRequest, reply: FastifyReply) {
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
    orderBy: { date: "desc" },
  });

  return reply.send({ transactions });
}