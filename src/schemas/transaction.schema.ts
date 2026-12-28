import { z } from "zod";

export const createTransactionSchema = z.object({
  description: z.string().min(1, "Descrição é obrigatória"),
  amount: z.number().positive("Valor precisa ser maior que zero"),
  date: z.coerce.date(),
  categoryId: z.string().min(1, "Categoria é obrigatória"),
  type: z.enum(["income", "expense"]),
});

export const listTransactionsSchema = z.object({
  month: z.coerce.number().min(1).max(12),
  year: z.coerce.number().min(2000),
});