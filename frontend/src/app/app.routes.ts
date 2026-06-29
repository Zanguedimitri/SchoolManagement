import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: '',
    canActivate: [AuthGuard],
    loadComponent: () => import('./components/layout/layout.component').then(m => m.LayoutComponent),
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'etudiants',
        canActivate: [RoleGuard],
        data: { roles: ['ADMIN_SYSTEME', 'SECRETARIAT', 'ENSEIGNANT', 'CHEF_DEPARTEMENT'] },
        loadComponent: () => import('./pages/etudiants/etudiants.component').then(m => m.EtudiantsComponent)
      },
      {
        path: 'enseignants',
        canActivate: [RoleGuard],
        data: { roles: ['ADMIN_SYSTEME', 'RH', 'CHEF_DEPARTEMENT'] },
        loadComponent: () => import('./pages/enseignants/enseignants.component').then(m => m.EnseignantsComponent)
      },
      {
        path: 'notes',
        canActivate: [RoleGuard],
        data: { roles: ['ENSEIGNANT', 'CHEF_DEPARTEMENT', 'ETUDIANT', 'SECRETARIAT'] },
        loadComponent: () => import('./pages/notes/notes.component').then(m => m.NotesComponent)
      },
      {
        path: 'emploi-du-temps',
        loadComponent: () => import('./pages/emploi-du-temps/emploi-du-temps.component').then(m => m.EmploiDuTempsComponent)
      },
      {
        path: 'conges',
        canActivate: [RoleGuard],
        data: { roles: ['ENSEIGNANT', 'RH', 'ADMIN_SYSTEME'] },
        loadComponent: () => import('./pages/conges/conges.component').then(m => m.CongesComponent)
      },
      {
        path: 'parametres',
        canActivate: [RoleGuard],
        data: { roles: ['ADMIN_SYSTEME'] },
        loadComponent: () => import('./pages/parametres/parametres.component').then(m => m.ParametresComponent)
      },
    ]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
