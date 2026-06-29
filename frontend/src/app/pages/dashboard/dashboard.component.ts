import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { UserRole } from '../../models/user.model';

import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';

interface StatCard {
  title: string;
  value: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatGridListModule],
  template: `
    <div class="dashboard-header">
      <h1>Tableau de bord</h1>
      <p class="subtitle">Bienvenue, {{ userName }} | {{ roleLabel }}</p>
    </div>

    <div class="card-grid">
      <mat-card class="stats-card" *ngFor="let stat of stats">
        <mat-card-header>
          <mat-icon [style.color]="stat.color" mat-card-avatar>{{ stat.icon }}</mat-icon>
          <mat-card-title>{{ stat.title }}</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="stats-value">{{ stat.value }}</div>
        </mat-card-content>
      </mat-card>
    </div>

    <div class="info-section mt-16">
      <mat-card>
        <mat-card-header>
          <mat-icon mat-card-avatar color="primary">info</mat-icon>
          <mat-card-title>Plateforme ENSPD</mat-card-title>
          <mat-card-subtitle>Systeme de gestion universitaire integre</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p>Cette plateforme permet la gestion centralisee de :</p>
          <ul>
            <li>Les etudiants et leurs inscriptions</li>
            <li>Les enseignants et leurs affectations</li>
            <li>Les notes et releves</li>
            <li>Les emplois du temps</li>
            <li>Les conges et absences</li>
            <li>La bibliotheque et les ouvrages</li>
            <li>Les salles et infrastructure</li>
          </ul>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .dashboard-header {
      margin-bottom: 24px;
      h1 { margin: 0; font-size: 28px; font-weight: 500; }
      .subtitle { color: rgba(0,0,0,0.6); margin-top: 4px; }
    }
    .info-section ul {
      padding-left: 20px;
      li { margin: 8px 0; }
    }
  `]
})
export class DashboardComponent implements OnInit {
  userName = '';
  roleLabel = '';
  stats: StatCard[] = [];

  private roleLabels: Record<string, string> = {
    [UserRole.ADMIN_SYSTEME]: 'Administrateur Systeme',
    [UserRole.ETUDIANT]: 'Etudiant',
    [UserRole.ENSEIGNANT]: 'Enseignant',
    [UserRole.CHEF_DEPARTEMENT]: 'Chef de Departement',
    [UserRole.RH]: 'Ressources Humaines',
    [UserRole.COMPTABLE]: 'Comptable',
    [UserRole.SECRETARIAT]: 'Secretariat',
    [UserRole.BIBLIOTHECAIRE]: 'Bibliothecaire',
    [UserRole.RESP_INFRA]: 'Responsable Infrastructure',
  };

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.userName = `${user.prenom} ${user.nom}`;
      this.roleLabel = this.roleLabels[user.role] || user.role;
    }

    this.stats = [
      { title: 'Etudiants', value: '3,000+', icon: 'school', color: '#3f51b5' },
      { title: 'Enseignants', value: '150+', icon: 'person', color: '#e91e63' },
      { title: 'Modules', value: '120+', icon: 'book', color: '#009688' },
      { title: 'Salles', value: '45', icon: 'meeting_room', color: '#ff9800' },
    ];
  }
}
