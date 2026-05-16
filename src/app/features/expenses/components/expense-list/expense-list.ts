import { Component, inject, signal, computed, ViewChild } from '@angular/core';
import { NgFor, NgIf, NgClass, DatePipe, CurrencyPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { Expense, ExpenseCategory, ExpenseInput } from '../../models/expense-model';
import { ExpenseService } from '../../services/expenseService';
import { ExpenseAdd } from '../expense-add/expense-add';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [NgIf, NgFor, NgClass, DatePipe, CurrencyPipe, ExpenseAdd],
  templateUrl: './expense-list.html',
  styleUrls: ['./expense-list.css']
})
export class ExpenseList {
  @ViewChild(ExpenseAdd) expenseForm!: ExpenseAdd;

  expenseCategory = ExpenseCategory;

  showModal = signal(false);
  modalMessage = signal('');
  selectedExpense = signal<Expense | null>(null);
  searchText = signal('');

  private expenseService = inject(ExpenseService);

  expensesList = toSignal(this.expenseService.expenses$, { initialValue: [] });

  filteredExpenses = computed(() => {
    const text = this.searchText().toLowerCase();
    return this.expensesList().filter((e: Expense) =>
      e.description.toLowerCase().includes(text)
    );
  });

  categoryConfig: Record<ExpenseCategory, { label: string; badge: string; avatar: string; emoji: string }> = {
    [ExpenseCategory.Housing]:       { label: 'Housing',       badge: 'badge-housing',       avatar: 'avatar-housing',       emoji: '🏠' },
    [ExpenseCategory.Food]:          { label: 'Food',          badge: 'badge-food',          avatar: 'avatar-food',          emoji: '🛒' },
    [ExpenseCategory.Entertainment]: { label: 'Entertainment', badge: 'badge-entertainment', avatar: 'avatar-entertainment', emoji: '🎬' },
    [ExpenseCategory.Health]:        { label: 'Health',        badge: 'badge-health',        avatar: 'avatar-health',        emoji: '🏥' },
    [ExpenseCategory.Transport]:     { label: 'Transport',     badge: 'badge-transport',     avatar: 'avatar-transport',     emoji: '🚗' },
    [ExpenseCategory.Others]:        { label: 'Others',        badge: 'badge-others',        avatar: 'avatar-others',        emoji: '💳' }
  };

  constructor() {
    this.expenseService.loadExpenses();
  }

  openModal(): void {
    this.selectedExpense.set(null);
    this.modalMessage.set('Agrega un nuevo gasto');
    this.showModal.set(true);
  }

  closeModal(): void {
    if (this.expenseForm?.canDeactivate() === false) return;
    this.showModal.set(false);
  }

  editExpense(expense: Expense): void {
    this.selectedExpense.set(expense);
    this.modalMessage.set('Edita tu gasto');
    this.showModal.set(true);
  }

  onExpenseAdded(data: ExpenseInput): void {
    if (this.selectedExpense()) {
      const updated: Expense = { id: this.selectedExpense()!.id, ...data };
      this.expenseService.editExpense(updated.id, updated);
    } else {
      this.expenseService.addExpense(data);
    }
    this.selectedExpense.set(null);
    this.showModal.set(false);
  }

  deleteExpense(id: number): void {
    this.expenseService.deleteExpense(id);
  }
}