import type { FastifyReply, FastifyRequest } from "fastify";
import { prisma } from "../../config/prisma";

export async function getCategories(_request: FastifyRequest, reply: FastifyReply) {
  const categories = await prisma.category.findMany({
    orderBy: [{ type: "asc" }, { name: "asc" }],
  });

  return reply.send({ categories });
}