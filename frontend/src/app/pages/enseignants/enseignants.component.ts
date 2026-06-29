import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

interface Enseignant {
  id_enseignant: number;
  nom: string;
  prenom: string;
  email: string;
  grade: string;
  specialite: string;
  solde_conges: number;
}

@Component({
  selector: 'app-enseignants',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  template: `
    <div class="page-header">
      <h1>Gestion des Enseignants</h1>
    </div>

    <div class="table-container">
      <mat-card>
        <table mat-table [dataSource]="enseignants" class="full-width">
          <ng-container matColumnDef="id">
            <th mat-header-cell *matHeaderCellDef>ID</th>
            <td mat-cell *matCellDef="let e">{{ e.id_enseignant }}</td>
          </ng-container>
          <ng-container matColumnDef="nom">
            <th mat-header-cell *matHeaderCellDef>Nom Complet</th>
            <td mat-cell *matCellDef="let e">{{ e.nom }} {{ e.prenom }}</td>
          </ng-container>
          <ng-container matColumnDef="email">
            <th mat-header-cell *matHeaderCellDef>Email</th>
            <td mat-cell *matCellDef="let e">{{ e.email }}</td>
          </ng-container>
          <ng-container matColumnDef="grade">
            <th mat-header-cell *matHeaderCellDef>Grade</th>
            <td mat-cell *matCellDef="let e">{{ e.grade || '-' }}</td>
          </ng-container>
          <ng-container matColumnDef="specialite">
            <th mat-header-cell *matHeaderCellDef>Specialite</th>
            <td mat-cell *matCellDef="let e">{{ e.specialite || '-' }}</td>
          </ng-container>
          <ng-container matColumnDef="conges">
            <th mat-header-cell *matHeaderCellDef>Solde Conges</th>
            <td mat-cell *matCellDef="let e">{{ e.solde_conges }} jours</td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>

        <div *ngIf="loading" class="loading-row">
          <mat-spinner diameter="30"></mat-spinner>
        </div>
      </mat-card>
    </div>
  `,
  styles: [`
    .page-header { margin-bottom: 16px; h1 { margin: 0; } }
    .loading-row { display: flex; justify-content: center; padding: 24px; }
  `]
})
export class EnseignantsComponent implements OnInit {
  enseignants: Enseignant[] = [];
  displayedColumns = ['id', 'nom', 'email', 'grade', 'specialite', 'conges'];
  loading = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loading = true;
    this.http.get<Enseignant[]>(`${environment.apiUrl}/enseignants`).subscribe({
      next: (data) => { this.enseignants = data; this.loading = false; },
      error: () => {
        this.loading = false;
        this.enseignants = [
          { id_enseignant: 1, nom: 'Curie', prenom: 'Marie', email: 'enseignant@enspd.com', grade: 'Professeur', specialite: 'Informatique', solde_conges: 45 },
          { id_enseignant: 2, nom: 'Lagrange', prenom: 'Pierre', email: 'chef@enspd.com', grade: 'Maitre de Conferences', specialite: 'Mathematiques', solde_conges: 30 },
        ];
      }
    });
  }
}
