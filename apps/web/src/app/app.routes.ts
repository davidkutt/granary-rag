import { Routes } from '@angular/router';
import { roleGuard } from './core/role.guard';

export const routes: Routes = [
  {
    path: '',
    title: 'granary',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    // One route for `chat` and `chat/:id`, so the page survives starting a conversation.
    matcher: (url) =>
      url[0]?.path === 'chat' && url.length <= 2
        ? { consumed: url, posParams: url[1] ? { id: url[1] } : undefined }
        : null,
    title: 'Chat · granary',
    canActivate: [roleGuard],
    data: { role: 'viewer' },
    loadComponent: () =>
      import('./features/conversations/conversations').then((m) => m.Conversations),
  },
  {
    path: 'documents',
    title: 'Documents · granary',
    canActivate: [roleGuard],
    data: { role: 'viewer' },
    loadComponent: () => import('./features/documents/documents').then((m) => m.Documents),
  },
  {
    path: 'inspector',
    title: 'Retrieval inspector · granary',
    canActivate: [roleGuard],
    data: { role: 'viewer' },
    loadComponent: () => import('./features/inspector/inspector').then((m) => m.Inspector),
  },
  {
    path: 'admin/audit',
    title: 'Audit log · granary',
    canActivate: [roleGuard],
    data: { role: 'admin' },
    loadComponent: () => import('./features/admin/audit').then((m) => m.Audit),
  },
  {
    path: 'admin/usage',
    title: 'Usage · granary',
    canActivate: [roleGuard],
    data: { role: 'admin' },
    loadComponent: () => import('./features/admin/usage').then((m) => m.Usage),
  },
  {
    path: 'admin/reindex',
    title: 'Re-index · granary',
    canActivate: [roleGuard],
    data: { role: 'admin' },
    loadComponent: () => import('./features/admin/reindex').then((m) => m.Reindex),
  },
  { path: '**', redirectTo: '' },
];
