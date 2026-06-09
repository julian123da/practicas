import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.Dashboard) },
  { path: 'tasks', loadComponent: () => import('./pages/tasks/tasks').then(m => m.Tasks) },
  { path: 'settings', loadComponent: () => import('./pages/settings/settings').then(m => m.Settings) },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found').then(m => m.NotFound) }
];
