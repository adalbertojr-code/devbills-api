import "dotenv/config";
import { app } from "./app";
import { env } from "./config/env";
import { seedGlobalCategories } from "./services/globalCategories.service";

async function start() {
  await seedGlobalCategories();

  await app.listen({ port: env.PORT, host: "0.0.0.0" });
  console.log(`Servidor rodando na porta ${env.PORT}`);
}

start().catch((erro) => {
  app.log.error(erro);
  process.exit(1);
});