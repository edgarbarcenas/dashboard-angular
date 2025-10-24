import { Routes } from '@angular/router';
import { authGuard } from './presentation/guards/auth/auth.guard';

export const routes: Routes = [
    { 
        path: '', 
        loadComponent: () => import('./presentation/pages/login/login.page').then(m => m.LoginPage) 
    },
    { 
        path: 'dashboard', 
        loadComponent: () => import('./presentation/pages/dashboard/dashboard.page').then(m => m.DashboardPage), 
        canActivate: [authGuard] 
    },
    { path: '**', redirectTo: '' },
];
