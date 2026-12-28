import type { FastifyInstance } from "fastify";
import { getUserInfo } from "../controllers/users/getUserInfo";

export async function userRoutes(app: FastifyInstance) {
  app.get("/users/info", getUserInfo);
}