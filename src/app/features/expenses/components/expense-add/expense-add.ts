import { Component, EventEmitter, Output, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Expense, ExpenseCategory } from '../../models/expense-model';

export interface CanComponentDeactivate {
  canDeactivate: () => boolean;
}

@Component({
  selector: 'app-expense-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './expense-add.html',
  styleUrls: ['./expense-add.css']
})
export class ExpenseAdd implements OnChanges, CanComponentDeactivate {
  @Output() expenseCreated = new EventEmitter<Omit<Expense, 'id'>>();
  @Input() expense: Expense | null = null;

  expenseForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.expenseForm = this.fb.group({
      description: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(40)]],
      amount: [0, [Validators.required, Validators.min(1)]],
      date: ['', Validators.required],
      category: [ExpenseCategory.Others]
    });
  }

  addExpense(): void {
    if (this.expenseForm.invalid) {
      this.expenseForm.markAllAsTouched();
      return;
    }

    this.expenseCreated.emit(this.expenseForm.value);
    this.expenseForm.reset();
  }

  ngOnChanges(): void {
    if (this.expense) {
      this.expenseForm.patchValue({
        description: this.expense.description,
        amount: this.expense.amount,
        date: this.expense.date,
        category: this.expense.category
      });
    }
  }

  canDeactivate(): boolean {
    if (this.expenseForm.dirty) {
      return confirm('Tienes cambios sin guardar ¿Deseas salir?');
    }

    return true;
  }
}