import type { FastifyInstance } from "fastify";
import { getCategories } from "../controllers/categories/getCategories";

export async function categoryRoutes(app: FastifyInstance) {
  app.get("/categories", getCategories);
}