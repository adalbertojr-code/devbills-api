import type { FastifyRequest } from "fastify";
import { prisma } from "./prisma";

export async function getUserId(request: FastifyRequest): Promise<string> {
  const header = request.headers.authorization;
  const token = header?.replace("Bearer ", "").trim();

  if (token && token !== "<COLE_SEU_TOKEN_AQUI>") {
    return token;
  }

  const user = await prisma.user.upsert({
    where: { email: "teste@devbills.local" },
    update: {},
    create: { id: "usuario-teste", name: "Usuário Teste", email: "teste@devbills.local" },
  });

  return user.id;
}