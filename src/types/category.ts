import type { TransactionType } from "@prisma/client";

export type GlobalCategoryInput = {
  name: string;
  color: string;
  type: TransactionType;
};