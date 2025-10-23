import { Routes } from '@angular/router';
import { canActivateAuthRole } from './shared/guard/auth.guard';

export const routes: Routes = [
  {
    path: 'dashboard',
    canActivate: [canActivateAuthRole],
    data: {
      role: 'admin' // Specify the required role for this route
    },
    loadComponent: () =>
      import('./gifs/pages/dashboard-page/dashboard-page.component').then(
        (m) => (m as any).DashboardPageComponent || (m as any).default
      ),
    children: [
      {
        path: 'trending',
        loadComponent: () =>
          import('./gifs/pages/trending-page/trending-page.component').then(
            (m) => (m as any).TrendingPageComponent || (m as any).default
          ),
      },
      {
        path: 'search',
        loadComponent: () =>
          import('./gifs/pages/search-page/search-page.component').then(
            (m) => (m as any).SearchPageComponent || (m as any).default
          ),
      },
      {
        path: 'history/:query',
        loadComponent: () =>
          import('./gifs/pages/gif-history/gif-history.component').then(
            (m) => (m as any).GifHistoryComponent || (m as any).default
          ),
      },
      {
        path: 'deployLogs',
        loadComponent: () =>
          import('./gifs/pages/deployLogs-page/deployLogs-page').then(
            (m) => (m as any).DeployLogsPage || (m as any).default
          ),
      },
      {
        path: '**',
        redirectTo: 'deployLogs',
      }
    ]
  },
  {
    path: 'forbidden',
    loadComponent: () =>
      import('./shared/forbiden-page/forbiden-page.component').then(
        (m) => (m as any).ForbidenPageComponent || (m as any).default
      )
  },



  {
    path: '**',
    redirectTo: 'dashboard',
  }
];
