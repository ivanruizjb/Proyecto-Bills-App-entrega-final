export enum ExpenseCategory {
    Housing,
    Food,
    Entertainment,
    Health,
    Transport,
    Others,
}

export interface Expense {
    id: number;
    description: string;
    amount: number;
    date: string;
    category: ExpenseCategory;
}
export interface ExpenseAdd {
  description: string;
  amount: number;
  date: string;
  category: ExpenseCategory;
}

export type ExpenseInput = Omit<Expense, 'id'>;