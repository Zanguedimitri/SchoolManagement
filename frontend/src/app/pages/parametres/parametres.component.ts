import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';

interface LogEntry {
  id_log: number;
  action: string;
  entite: string;
  id_entite: string;
  details: string;
  adresse_ip: string;
  date_action: string;
  utilisateur?: string;
}

interface UserAccount {
  id_user: number;
  email: string;
  nom: string;
  prenom: string;
  role: string;
  actif: boolean;
  date_creation: string;
}

@Component({
  selector: 'app-parametres',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule, MatButtonModule, MatIconModule, MatChipsModule],
  template: `
    <div class="page-header">
      <h1>Parametres Systeme</h1>
    </div>

    <mat-card class="mb-16">
      <mat-card-header>
        <mat-icon mat-card-avatar color="primary">people</mat-icon>
        <mat-card-title>Utilisateurs</mat-card-title>
        <mat-card-subtitle>{{ users.length }} comptes enregistres</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <table mat-table [dataSource]="users" class="full-width">
          <ng-container matColumnDef="id">
            <th mat-header-cell *matHeaderCellDef>ID</th>
            <td mat-cell *matCellDef="let u">{{ u.id_user }}</td>
          </ng-container>
          <ng-container matColumnDef="nom">
            <th mat-header-cell *matHeaderCellDef>Nom</th>
            <td mat-cell *matCellDef="let u">{{ u.prenom }} {{ u.nom }}</td>
          </ng-container>
          <ng-container matColumnDef="email">
            <th mat-header-cell *matHeaderCellDef>Email</th>
            <td mat-cell *matCellDef="let u">{{ u.email }}</td>
          </ng-container>
          <ng-container matColumnDef="role">
            <th mat-header-cell *matHeaderCellDef>Role</th>
            <td mat-cell *matCellDef="let u">
              <mat-chip-listbox>
                <mat-chip-option [selected]="true" color="primary">{{ u.role }}</mat-chip-option>
              </mat-chip-listbox>
            </td>
          </ng-container>
          <ng-container matColumnDef="statut">
            <th mat-header-cell *matHeaderCellDef>Statut</th>
            <td mat-cell *matCellDef="let u">
              <span class="status-badge" [class.active]="u.actif">{{ u.actif ? 'Actif' : 'Inactif' }}</span>
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="userColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: userColumns;"></tr>
        </table>
      </mat-card-content>
    </mat-card>

    <mat-card>
      <mat-card-header>
        <mat-icon mat-card-avatar color="warn">history</mat-icon>
        <mat-card-title>Logs d'Audit</mat-card-title>
        <mat-card-subtitle>Traçabilite des actions</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <table mat-table [dataSource]="logs" class="full-width">
          <ng-container matColumnDef="date">
            <th mat-header-cell *matHeaderCellDef>Date</th>
            <td mat-cell *matCellDef="let l">{{ l.date_action | date:'dd/MM/yyyy HH:mm' }}</td>
          </ng-container>
          <ng-container matColumnDef="action">
            <th mat-header-cell *matHeaderCellDef>Action</th>
            <td mat-cell *matCellDef="let l">{{ l.action }}</td>
          </ng-container>
          <ng-container matColumnDef="entite">
            <th mat-header-cell *matHeaderCellDef>Entite</th>
            <td mat-cell *matCellDef="let l">{{ l.entite }}</td>
          </ng-container>
          <ng-container matColumnDef="ip">
            <th mat-header-cell *matHeaderCellDef>IP</th>
            <td mat-cell *matCellDef="let l">{{ l.adresse_ip || '-' }}</td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="logColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: logColumns;"></tr>
        </table>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .page-header { margin-bottom: 16px; h1 { margin: 0; } }
    .mb-16 { margin-bottom: 16px; }
    .status-badge { padding: 4px 12px; border-radius: 12px; font-size: 12px; background: #ffebee; color: #c62828; }
    .status-badge.active { background: #e8f5e9; color: #2e7d32; }
  `]
})
export class ParametresComponent implements OnInit {
  users: UserAccount[] = [];
  logs: LogEntry[] = [];
  userColumns = ['id', 'nom', 'email', 'role', 'statut'];
  logColumns = ['date', 'action', 'entite', 'ip'];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<UserAccount[]>(`${environment.apiUrl}/users`).subscribe({
      next: (data) => { this.users = data; },
      error: () => {
        this.users = [
          { id_user: 1, email: 'admin@enspd.com', nom: 'Systeme', prenom: 'Admin', role: 'ADMIN_SYSTEME', actif: true, date_creation: '2024-01-01' },
          { id_user: 2, email: 'etudiant@enspd.com', nom: 'Dupont', prenom: 'Jean', role: 'ETUDIANT', actif: true, date_creation: '2024-01-01' },
          { id_user: 3, email: 'enseignant@enspd.com', nom: 'Curie', prenom: 'Marie', role: 'ENSEIGNANT', actif: true, date_creation: '2024-01-01' },
          { id_user: 4, email: 'rh@enspd.com', nom: 'Martin', prenom: 'Sophie', role: 'RH', actif: true, date_creation: '2024-01-01' },
        ];
      }
    });

    this.http.get<{ data: LogEntry[] }>(`${environment.apiUrl}/audit/logs`).subscribe({
      next: (res) => { this.logs = res.data; },
      error: () => {
        this.logs = [
          { id_log: 1, action: 'CONNEXION', entite: 'utilisateur', id_entite: '1', details: 'Login admin', adresse_ip: '192.168.1.1', date_action: '2025-01-15T08:30:00' },
          { id_log: 2, action: 'CREATION', entite: 'note', id_entite: '1', details: 'Note creee', adresse_ip: '192.168.1.2', date_action: '2025-01-15T09:15:00' },
          { id_log: 3, action: 'INSCRIPTION', entite: 'etudiant', id_entite: '21G12345', details: 'Inscription module GL401', adresse_ip: '192.168.1.3', date_action: '2025-01-15T10:00:00' },
        ];
      }
    });
  }
}
