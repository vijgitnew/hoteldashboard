import { Routes } from '@angular/router';
import { Layout } from './shared/components/layout/layout';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        canActivate: [authGuard],   // 🔐 protect dashboard
        loadChildren: () =>
          import('./features/dashboard/dashboard.routes').then(m => m.routes)
      },
      {
        path: 'rooms',
        canActivate: [authGuard],   // 🔐 protect rooms
        loadChildren: () =>
          import('./features/rooms/room.routes').then(m => m.routes)
      }
    ]
  },
  {
    path: 'login',
    loadChildren: () =>
      import('./features/auth/auth.routes').then(m => m.routes)
  }
];



