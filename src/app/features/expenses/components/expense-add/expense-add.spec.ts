import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExpenseAdd } from './expense-add';

describe('ExpenseAdd', () => {
  let component: ExpenseAdd;
  let fixture: ComponentFixture<ExpenseAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseAdd]
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('debe iniciar formulario inválido', () => {
    expect(component.expenseForm.valid).toBe(false);
  });

  it('debe detectar cambios sin guardar', () => {
    component.expenseForm.patchValue({ description: 'Comida' });
    component.expenseForm.markAsDirty();

    expect(component.expenseForm.dirty).toBe(true);
  });
});