import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Expense, ExpenseCategory } from '../../models/expense-model';
import { Input } from '@angular/core';

@Component({
  selector: 'app-expense-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './expense-add.html',
  styleUrls: ['./expense-add.css']
})
export class ExpenseAdd {

@Output() expenseCreated = new EventEmitter<Omit<Expense, 'id'>>();
  description = '';
  amount = 0;
  date = '';
  category = ExpenseCategory.Others;;

  addExpense() {

    const expenseData = {

      description: this.description,
      amount: this.amount,
      date: this.date,
      category: this.category
    };

    this.expenseCreated.emit(expenseData);
  }

  @Input() expense: Expense | null = null;
  ngOnChanges() {

    if (this.expense) {
      this.description = this.expense.description;
      this.amount = this.expense.amount;
      this.date = this.expense.date;
      this.category = this.expense.category;
    }
  }
}