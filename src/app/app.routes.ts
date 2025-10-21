import { Routes } from '@angular/router';
import { AuthGuard } from './shared/guard/auth.guard';

export const routes: Routes = [
  {
    path: 'dashboard',
    canActivate: [AuthGuard],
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
        path: '**',
        redirectTo: 'trending',
      }
    ]
  },



  {
    path: '**',
    redirectTo: 'dashboard',
  }
];
