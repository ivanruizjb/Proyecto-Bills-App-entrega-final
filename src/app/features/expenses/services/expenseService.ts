import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { Expense, ExpenseAdd } from '../models/expense-model';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl;
  private ep = environment.endpoints;

  private expensesSubject = new BehaviorSubject<Expense[]>([]);
  expenses$ = this.expensesSubject.asObservable();

  loadExpenses(): void {
    this.http.get<Expense[]>(`${this.base}${this.ep.expenses}`)
      .subscribe(data => this.expensesSubject.next(data));
  }

  addExpense(expense: ExpenseAdd): void {
    this.http.post<Expense>(`${this.base}${this.ep.expensesAdd}`, expense)
      .subscribe(newExpense => {
        const current = this.expensesSubject.value;
        this.expensesSubject.next([...current, newExpense]);
      });
  }

  editExpense(id: number, updatedExpense: Expense): void {
    this.http.put<Expense>(`${this.base}${this.ep.expensesUpdate(id)}`, updatedExpense)
      .subscribe(updated => {
        const current = this.expensesSubject.value;
        this.expensesSubject.next(current.map(e => e.id === id ? updated : e));
      });
  }

  deleteExpense(id: number): void {
    this.http.delete<void>(`${this.base}${this.ep.expensesDelete(id)}`)
      .subscribe(() => {
        const current = this.expensesSubject.value;
        this.expensesSubject.next(current.filter(e => e.id !== id));
      });
  }
}