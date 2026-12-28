import type { FastifyInstance } from "fastify";
import { createTransaction } from "../controllers/transactions/createTransaction";
import { deleteTransaction } from "../controllers/transactions/deleteTransaction";
import { getCategorySummary } from "../controllers/transactions/getCategorySummary";
import { getTransactions } from "../controllers/transactions/getTransactions";
import { getTransactionSummary } from "../controllers/transactions/getTransactionSummary";

export async function transactionRoutes(app: FastifyInstance) {
  app.post("/transactions", createTransaction);
  app.get("/transactions", getTransactions);
  app.get("/transactions/summary", getTransactionSummary);
  app.get("/transactions/summary/categories", getCategorySummary);
  app.delete("/transactions/:id", deleteTransaction);
}