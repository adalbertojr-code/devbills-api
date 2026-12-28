import type { FastifyReply, FastifyRequest } from "fastify";
import { getUserId } from "../../config/auth";
import { prisma } from "../../config/prisma";

export async function getUserInfo(request: FastifyRequest, reply: FastifyReply) {
  const userId = await getUserId(request);
  const user = await prisma.user.findUnique({ where: { id: userId } });

  return reply.send({ user });
}