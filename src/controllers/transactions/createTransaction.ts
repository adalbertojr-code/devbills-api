import type { FastifyReply, FastifyRequest } from "fastify";
import { getUserId } from "../../config/auth";
import { prisma } from "../../config/prisma";
import { createTransactionSchema } from "../../schemas/transaction.schema";

export async function createTransaction(request: FastifyRequest, reply: FastifyReply) {
  const parsed = createTransactionSchema.safeParse(request.body);

  if (!parsed.success) {
    return reply.status(400).send({ erro: parsed.error.issues[0].message });
  }

  const userId = await getUserId(request);

  const transaction = await prisma.transaction.create({
    data: { ...parsed.data, userId },
    include: { category: true },
  });

  return reply.status(201).send({ transaction });
}