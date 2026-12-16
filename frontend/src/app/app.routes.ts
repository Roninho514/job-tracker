import { Routes } from '@angular/router';
import { statsGuard } from './guards/stats-guard';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    {
        path: 'home',
        loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
    },
    {
        path: 'empresas',
        loadComponent: () => import('./pages/companies-page/companies-page').then((m) => m.CompaniesPage),
    },
    {
        path: 'estatisticas',
        canActivate: [statsGuard],
        loadComponent: () => import('./pages/stats-page/stats-page').then((m) => m.StatsPage),
    },
    { path: '**', redirectTo: 'home'},
    
];
