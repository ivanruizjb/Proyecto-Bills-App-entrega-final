import { Route } from '@angular/router';
import { LoginComponent } from './features/auth/pages/login/login';
import { Layout } from './layout/layout/layout';
import { authGuard } from './core/guards/auth-guard';

export const routes: Route[] = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    children: [
      {
        path: 'inicio',
        loadComponent: () => import('./features/pages/inicio/inicio').then(m => m.Inicio)
      },
      {
        path: 'gastos',
        loadComponent: () => import('./features/expenses/components/expense-list/expense-list').then(m => m.ExpenseList)
      },
      {
        path: 'ingresos',
        loadComponent: () => import('./features/pages/ingresos/ingresos').then(m => m.Ingresos)
      },
      {
        path: 'metas',
        loadComponent: () => import('./features/pages/metas/metas').then(m => m.Metas)
      },
      {
        path: 'nuevo-gasto',
        loadComponent: () => import('./features/expenses/components/expense-add/expense-add').then(m => m.ExpenseAdd)
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];