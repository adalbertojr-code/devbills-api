import type { FastifyReply, FastifyRequest } from "fastify";
import { getUserId } from "../../config/auth";
import { prisma } from "../../config/prisma";

export async function deleteTransaction(request: FastifyRequest, reply: FastifyReply) {
  const { id } = request.params as { id: string };
  const userId = await getUserId(request);

  const existente = await prisma.transaction.findFirst({ where: { id, userId } });

  if (!existente) {
    return reply.status(404).send({ erro: "Transação não encontrada" });
  }

  await prisma.transaction.delete({ where: { id } });

  return reply.status(204).send();
}