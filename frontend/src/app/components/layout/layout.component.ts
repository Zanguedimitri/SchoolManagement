import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { UserRole } from '../../models/user.model';

// Material imports
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  roles: UserRole[];
}

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatDividerModule,
  ],
  template: `
    <mat-toolbar color="primary" class="toolbar">
      <button mat-icon-button (click)="drawer.toggle()">
        <mat-icon>menu</mat-icon>
      </button>
      <span class="toolbar-title">ENSPD - Plateforme Universitaire</span>
      <span class="spacer"></span>
      <span class="user-info mr-8">{{ userName }}</span>
      <button mat-icon-button [matMenuTriggerFor]="userMenu">
        <mat-icon>account_circle</mat-icon>
      </button>
      <mat-menu #userMenu="matMenu">
        <button mat-menu-item disabled>
          <mat-icon>person</mat-icon>
          <span>{{ userRole }}</span>
        </button>
        <mat-divider></mat-divider>
        <button mat-menu-item (click)="logout()">
          <mat-icon>logout</mat-icon>
          <span>Deconnexion</span>
        </button>
      </mat-menu>
    </mat-toolbar>

    <mat-sidenav-container class="sidenav-container">
      <mat-sidenav #drawer mode="side" opened class="sidenav" [fixedInViewport]="false">
        <mat-nav-list>
          <a mat-list-item 
             *ngFor="let item of filteredNavItems" 
             [routerLink]="item.route"
             routerLinkActive="active-link">
            <mat-icon matListItemIcon>{{ item.icon }}</mat-icon>
            <span matListItemTitle>{{ item.label }}</span>
          </a>
        </mat-nav-list>
      </mat-sidenav>

      <mat-sidenav-content class="content">
        <div class="container">
          <router-outlet></router-outlet>
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    .toolbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
    }
    .sidenav-container {
      position: absolute;
      top: 64px;
      bottom: 0;
      left: 0;
      right: 0;
    }
    .sidenav {
      width: 260px;
      background: #fafafa;
    }
    .content {
      padding-top: 16px;
    }
    .user-info {
      font-size: 14px;
      opacity: 0.9;
    }
    .active-link {
      background-color: rgba(63, 81, 181, 0.12) !important;
      color: #3f51b5 !important;
    }
    @media (max-width: 768px) {
      .sidenav {
        width: 200px;
      }
    }
  `]
})
export class LayoutComponent implements OnInit {
  userName = '';
  userRole = '';

  navItems: NavItem[] = [
    { label: 'Tableau de bord', icon: 'dashboard', route: '/dashboard', roles: [] },
    { label: 'Etudiants', icon: 'school', route: '/etudiants', roles: [UserRole.ADMIN_SYSTEME, UserRole.SECRETARIAT, UserRole.ENSEIGNANT, UserRole.CHEF_DEPARTEMENT] },
    { label: 'Enseignants', icon: 'person', route: '/enseignants', roles: [UserRole.ADMIN_SYSTEME, UserRole.RH, UserRole.CHEF_DEPARTEMENT] },
    { label: 'Notes', icon: 'grade', route: '/notes', roles: [UserRole.ENSEIGNANT, UserRole.CHEF_DEPARTEMENT, UserRole.ETUDIANT, UserRole.SECRETARIAT] },
    { label: 'Emploi du temps', icon: 'calendar_today', route: '/emploi-du-temps', roles: [] },
    { label: 'Conges', icon: 'beach_access', route: '/conges', roles: [UserRole.ENSEIGNANT, UserRole.RH, UserRole.ADMIN_SYSTEME] },
    { label: 'Parametres', icon: 'settings', route: '/parametres', roles: [UserRole.ADMIN_SYSTEME] },
  ];

  filteredNavItems: NavItem[] = [];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.userName = `${user.prenom} ${user.nom}`;
      this.userRole = user.role;
      this.filteredNavItems = this.navItems.filter(item => 
        item.roles.length === 0 || item.roles.includes(user.role)
      );
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
