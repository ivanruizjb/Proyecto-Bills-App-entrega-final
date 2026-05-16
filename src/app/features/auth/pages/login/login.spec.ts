import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';

import { LoginComponent } from './login';
import { AuthService } from '../../../../core/services/auth.service';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let authService: AuthService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;

    authService = TestBed.inject(AuthService);
    router = TestBed.inject(Router);

    vi.spyOn(router, 'navigate');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('debe invalidar formulario vacío', () => {
    expect(component.loginForm.valid).toBe(false);
  });

  it('debe iniciar sesión y navegar al inicio', () => {
    component.loginForm.setValue({
      email: 'admin@test.com',
      password: '1234567890'
    });

    component.login();

    expect(authService.isLoggedIn()).toBe(true);
    expect(router.navigate).toHaveBeenCalledWith(['/inicio']);
  });
});