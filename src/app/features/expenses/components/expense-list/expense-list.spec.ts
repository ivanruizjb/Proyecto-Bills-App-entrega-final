import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExpenseList } from './expense-list';

describe('ExpenseList', () => {
  let component: ExpenseList;
  let fixture: ComponentFixture<ExpenseList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseList]
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('debe abrir modal', () => {
    component.openModal();
    expect(component.showModal()).toBe(true);
  });

  it('debe cerrar modal', () => {
    component.openModal();
    component.closeModal();
    expect(component.showModal()).toBe(false);
  });
});