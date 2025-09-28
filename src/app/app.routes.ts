import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'parent-child',
    loadComponent: () => import('./components/parent-child/parent.component').then(m => m.ParentComponent)
  },
  {
    path: 'rxjs-demo',
    loadComponent: () => import('./components/rxjs-demo/rxjs-demo.component').then(m => m.RxJSDemoComponent)
  },
  {
    path: 'reactive-forms',
    loadComponent: () => import('./components/forms/reactive-form.component').then(m => m.ReactiveFormComponent)
  },
  {
    path: 'template-forms',
    loadComponent: () => import('./components/forms/template-driven-form.component').then(m => m.TemplateDrivenFormComponent)
  },
  {
    path: 'pipes-demo',
    loadComponent: () => import('./components/pipes-demo/pipes-demo.component').then(m => m.PipesDemoComponent)
  },
  {
    path: 'directives-demo',
    loadComponent: () => import('./components/directives-demo/directives-demo.component').then(m => m.DirectivesDemoComponent)
  },
  {
    path: 'lifecycle-demo',
    loadComponent: () => import('./components/lifecycle-demo/lifecycle-demo.component').then(m => m.LifecycleDemoComponent)
  },
  {
    path: 'dependency-injection',
    loadComponent: () => import('./components/dependency-injection/di-demo.component').then(m => m.DIDemoComponent)
  },
  {
    path: 'signals-demo',
    loadComponent: () => import('./components/signals-demo/signals-demo.component').then(m => m.SignalsDemoComponent)
  },
  {
    path: '**',
    loadComponent: () => import('./components/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
