import type { FastifyInstance } from "fastify";
import { createTransaction } from "../controllers/transactions/createTransaction";
import { deleteTransaction } from "../controllers/transactions/deleteTransaction";
import { getTransactions } from "../controllers/transactions/getTransactions";
import { getTransactionSummary } from "../controllers/transactions/getTransactionSummary";

export async function transactionRoutes(app: FastifyInstance) {
  app.post("/transactions", createTransaction);
  app.get("/transactions", getTransactions);
  app.get("/transactions/summary", getTransactionSummary);
  app.delete("/transactions/:id", deleteTransaction);
}