import cors from "@fastify/cors";
import Fastify from "fastify";
import { categoryRoutes } from "./routes/category.routes";
import { transactionRoutes } from "./routes/transaction.routes";
import { userRoutes } from "./routes/user.routes";

export const app = Fastify({ logger: true });

app.register(cors, { origin: true });

app.get("/", async () => {
  return { mensagem: "DevBills no ar" };
});

app.register(categoryRoutes, { prefix: "/api" });
app.register(transactionRoutes, { prefix: "/api" });
app.register(userRoutes, { prefix: "/api" });