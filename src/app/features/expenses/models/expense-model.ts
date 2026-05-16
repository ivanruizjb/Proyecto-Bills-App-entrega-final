export enum ExpenseCategory {
    Housing = 0,
    Food = 1,
    Entertainment = 2,
    Health = 3,
    Transport = 4,
    Others = 5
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