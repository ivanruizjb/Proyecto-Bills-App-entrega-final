import { Component, inject, OnInit, signal } from '@angular/core';
import { Expense, ExpenseCategory } from '../../models/expense-model';
import { NgFor, NgClass, DatePipe, DecimalPipe, NgIf } from '@angular/common';
import { ExpenseAdd } from '../expense-add/expense-add';
import { ExpenseService } from '../../services/expenseServices';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [NgIf, NgFor, NgClass, DatePipe, DecimalPipe, ExpenseAdd],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css',
})
export class ExpenseList implements OnInit {
  expensecategory = ExpenseCategory;
  showModal = signal(false);
  modalMessage = signal('Agrega un nuevo gasto a tu lista');
  selectedExpense = signal<Expense | null>(null);
  expensesList = signal<Expense[]>([]);

  private expenseService = inject(ExpenseService);
  
  closeModal() {
    this.showModal.set(false);
  }
  // obtener lista desde API
  getExpensesList(): void {
    this.expenseService.getExpensesList()
      .subscribe((expenses) => {
        this.expensesList.set(expenses);
      });
  }
  ngOnInit(): void {
    this.getExpensesList();
  }

  // abrir modal nuevo gasto
  openModal(): void {
    this.selectedExpense.set(null);
    this.modalMessage.set('Agrega un nuevo gasto a tu lista');
    this.showModal.set(true);
  }

  // guardar gasto (crear o editar)
  onExpenseAdded(data: Omit<Expense, 'id'>): void {

    if (this.selectedExpense()) {

      this.expenseService
        .editExpense(this.selectedExpense()!.id, {
          id: this.selectedExpense()!.id,
          ...data
        })
        .subscribe(() => {
          this.getExpensesList();
        });

    } else {

      this.expenseService
        .addExpense(data)
        .subscribe(() => {
          this.getExpensesList();
        });

    }

    this.selectedExpense.set(null);
    this.showModal.set(false);
  }

  // eliminar gasto
  deleteExpense(id: number): void {
    this.expenseService
      .deleteExpense(id)
      .subscribe(() => {
        this.getExpensesList();
      });
  }

  // editar gasto
  editExpense(expense: Expense): void {
    this.selectedExpense.set(expense);
    this.modalMessage.set('Editar gasto');
    this.showModal.set(true);
  }
}