import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'feedback',
    loadComponent: () => import('./pages/feedback/feedback').then((m) => m.Feedback),
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./pages/forgot-password/forgot-password').then((m) => m.ForgotPassword),
    data: { public: true },
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
    data: { public: true },
  },
  {
    path: 'library',
    loadComponent: () => import('./pages/library/library').then((m) => m.Library),
  },
  {
    path: 'planning',
    loadComponent: () => import('./pages/planning/planning').then((m) => m.Planning),
  },
  {
    path: 'privacy-policies',
    loadComponent: () =>
      import('./pages/legal/privacy-policies/privacy-policies').then((m) => m.PrivacyPolicies),
    data: { public: true },
  },
  {
    path: 'protecao-de-dados',
    loadComponent: () =>
      import('./pages/legal/data-protection/data-protection').then((m) => m.DataProtection),
    data: { public: true },
  },
  {
    path: 'review',
    loadComponent: () => import('./pages/review/review').then((m) => m.Review),
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings').then((m) => m.Settings),
  },
  {
    path: 'signin',
    loadComponent: () => import('./pages/signin/signin').then((m) => m.Signin),
    data: { public: true },
  },
  {
    path: 'signup',
    loadComponent: () => import('./pages/signup/signup').then((m) => m.Signup),
    data: { public: true },
  },
  {
    path: 'terms-of-use',
    loadComponent: () => import('./pages/legal/terms-of-use/terms-of-use').then((m) => m.TermsOfUse),
    data: { public: true },
  },
  {
    path: 'support',
    loadComponent: () => import('./pages/support/support').then((m) => m.Support),
  },
  {
    path: 'support-ia',
    loadComponent: () => import('./pages/support-ia/support-ia').then((m) => m.SupportIA),
  },
];
