import { Routes } from '@angular/router';

import { DashboardComponent } from './features/dashboard/dashboard.component';

import { LoginComponent } from './features/auth/login/login.component';

import { Unauthorized } from './features/auth/unauthorized/unauthorized';

import { ClaimList } from './features/claims/claim-list/claim-list';

import { authGuard } from './core/guards/auth-guard';

import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'unauthorized',
    component: Unauthorized
  },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['Admin', 'ClaimsReviewer']
    }
  },

  {
    path: 'claims',
    component: ClaimList,
    canActivate: [authGuard],
    data: {
      roles: ['Admin', 'Provider', 'ClaimsReviewer']
    }
  },

  {
    path: 'review',
    loadComponent: () =>
      import('./features/admin/claim-review/claim-review')
        .then(m => m.ClaimReview),
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['Admin', 'ClaimsReviewer']
    }
  },

  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  {
    path: '**',
    redirectTo: 'dashboard'
  }
];