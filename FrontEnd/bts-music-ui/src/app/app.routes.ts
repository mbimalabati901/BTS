import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/dashboard-layout/dashboard-layout')
        .then(m => m.DashboardLayout),
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      },
      {
        path: 'home',
        loadComponent: () =>
          import('./layout/dashboard-layout/features/home/home')
            .then(m => m.Home)
      },
      {
        path: 'members',
        loadComponent: () =>
          import('./layout/dashboard-layout/features/members/members')
            .then(m => m.Members)
      },
      {
        path: 'albums',
        loadComponent: () =>
          import('./layout/dashboard-layout/features/albums/albums')
            .then(m => m.Albums)
      },
      {
        path: 'favorites',
        loadComponent: () =>
          import('./layout/dashboard-layout/features/favorites/favorites')
            .then(m => m.Favorites)
      },
      {
        path: '**',
        redirectTo: 'home'
      }
    ]
  },
  // {
  //   path: '**',
  //   redirectTo: 'home'
  // }
];
