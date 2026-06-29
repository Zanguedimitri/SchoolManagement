import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../services/auth.service';
import { UserRole } from '../../models/user.model';

import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatChipsModule } from '@angular/material/chips';

interface DemandeConge {
  id_conge: number;
  id_enseignant: number;
  enseignant_nom?: string;
  date_debut: string;
  date_fin: string;
  type: string;
  motif: string;
  statut: string;
  commentaire?: string;
  date_demande: string;
}

@Component({
  selector: 'app-conges',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatCardModule, MatTableModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatButtonModule, MatIconModule,
    MatDatepickerModule, MatNativeDateModule, MatChipsModule
  ],
  template: `
    <div class="page-header">
      <h1>Gestion des Conges</h1>
    </div>

    <!-- Formulaire de demande -->
    <mat-card class="mb-16" *ngIf="canCreate">
      <mat-card-header>
        <mat-card-title>Nouvelle Demande de Conge</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <form [formGroup]="congeForm" (ngSubmit)="onSubmit()">
          <div class="form-row">
            <mat-form-field appearance="outline">
              <mat-label>Date de debut</mat-label>
              <input matInput [matDatepicker]="picker1" formControlName="date_debut">
              <mat-datepicker-toggle matSuffix [for]="picker1"></mat-datepicker-toggle>
              <mat-datepicker #picker1></mat-datepicker>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Date de fin</mat-label>
              <input matInput [matDatepicker]="picker2" formControlName="date_fin">
              <mat-datepicker-toggle matSuffix [for]="picker2"></mat-datepicker-toggle>
              <mat-datepicker #picker2></mat-datepicker>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Type</mat-label>
              <mat-select formControlName="type">
                <mat-option value="annuel">Annuel</mat-option>
                <mat-option value="maladie">Maladie</mat-option>
                <mat-option value="formation">Formation</mat-option>
                <mat-option value="sans_solde">Sans Solde</mat-option>
              </mat-select>
            </mat-form-field>
          </div>
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Motif</mat-label>
            <textarea matInput formControlName="motif" rows="3"></textarea>
          </mat-form-field>
          <div class="form-actions">
            <button mat-raised-button color="primary" type="submit" [disabled]="congeForm.invalid">
              <mat-icon>send</mat-icon> Soumettre
            </button>
          </div>
        </form>
      </mat-card-content>
    </mat-card>

    <!-- Liste des demandes -->
    <mat-card>
      <mat-card-header>
        <mat-card-title>Demandes de Conges</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <table mat-table [dataSource]="conges" class="full-width">
          <ng-container matColumnDef="id">
            <th mat-header-cell *matHeaderCellDef>N°</th>
            <td mat-cell *matCellDef="let c">{{ c.id_conge }}</td>
          </ng-container>
          <ng-container matColumnDef="demandeur">
            <th mat-header-cell *matHeaderCellDef>Demandeur</th>
            <td mat-cell *matCellDef="let c">{{ c.enseignant_nom || 'Enseignant #' + c.id_enseignant }}</td>
          </ng-container>
          <ng-container matColumnDef="periode">
            <th mat-header-cell *matHeaderCellDef>Periode</th>
            <td mat-cell *matCellDef="let c">{{ c.date_debut | date:'dd/MM/yyyy' }} au {{ c.date_fin | date:'dd/MM/yyyy' }}</td>
          </ng-container>
          <ng-container matColumnDef="type">
            <th mat-header-cell *matHeaderCellDef>Type</th>
            <td mat-cell *matCellDef="let c">{{ c.type }}</td>
          </ng-container>
          <ng-container matColumnDef="statut">
            <th mat-header-cell *matHeaderCellDef>Statut</th>
            <td mat-cell *matCellDef="let c">
              <span class="status-badge" [class]="'status-' + c.statut">{{ c.statut }}</span>
            </td>
          </ng-container>
          <ng-container matColumnDef="actions" *ngIf="canManage">
            <th mat-header-cell *matHeaderCellDef>Actions</th>
            <td mat-cell *matCellDef="let c">
              <button mat-icon-button color="primary" *ngIf="c.statut === 'attente'" (click)="approuver(c.id_conge)">
                <mat-icon>check</mat-icon>
              </button>
              <button mat-icon-button color="warn" *ngIf="c.statut === 'attente'" (click)="refuser(c.id_conge)">
                <mat-icon>close</mat-icon>
              </button>
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .page-header { margin-bottom: 16px; h1 { margin: 0; } }
    .form-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
    .form-actions { margin-top: 16px; }
    .status-badge { padding: 4px 12px; border-radius: 12px; font-size: 12px; text-transform: uppercase; }
    .status-attente { background: #fff3e0; color: #e65100; }
    .status-approuve { background: #e8f5e9; color: #2e7d32; }
    .status-refuse { background: #ffebee; color: #c62828; }
    .status-annule { background: #f5f5f5; color: #616161; }
  `]
})
export class CongesComponent implements OnInit {
  congeForm: FormGroup;
  conges: DemandeConge[] = [];
  displayedColumns = ['id', 'demandeur', 'periode', 'type', 'statut'];
  canCreate = false;
  canManage = false;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {
    this.congeForm = this.fb.group({
      id_enseignant: [1],
      date_debut: ['', Validators.required],
      date_fin: ['', Validators.required],
      type: ['annuel'],
      motif: [''],
    });
  }

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    this.canCreate = user?.role === UserRole.ENSEIGNANT;
    this.canManage = user?.role === UserRole.RH || user?.role === UserRole.ADMIN_SYSTEME;
    
    if (this.canManage) {
      this.displayedColumns.push('actions');
    }

    this.loadConges();
  }

  loadConges(): void {
    this.http.get<DemandeConge[]>(`${environment.apiUrl}/conges`).subscribe({
      next: (data) => { this.conges = data; },
      error: () => {
        this.conges = [
          { id_conge: 1, id_enseignant: 1, enseignant_nom: 'Marie Curie', date_debut: '2025-01-15', date_fin: '2025-01-25', type: 'annuel', motif: 'Conges annuels', statut: 'attente', date_demande: '2025-01-01' },
          { id_conge: 2, id_enseignant: 2, enseignant_nom: 'Pierre Lagrange', date_debut: '2025-02-01', date_fin: '2025-02-05', type: 'formation', motif: 'Conference internationale', statut: 'approuve', date_demande: '2025-01-05' },
        ];
      }
    });
  }

  onSubmit(): void {
    if (this.congeForm.invalid) return;
    const data = {
      ...this.congeForm.value,
      date_debut: this.formatDate(this.congeForm.value.date_debut),
      date_fin: this.formatDate(this.congeForm.value.date_fin),
    };
    this.http.post(`${environment.apiUrl}/conges`, data).subscribe({
      next: () => {
        this.snackBar.open('Demande soumise', 'Fermer', { duration: 3000 });
        this.congeForm.reset({ type: 'annuel' });
        this.loadConges();
      },
      error: () => {
        this.snackBar.open('Erreur lors de la soumission', 'Fermer', { duration: 5000 });
      }
    });
  }

  approuver(id: number): void {
    this.http.patch(`${environment.apiUrl}/conges/${id}/approuver`, {}).subscribe({
      next: () => { this.snackBar.open('Demande approuvee', 'Fermer', { duration: 3000 }); this.loadConges(); },
      error: () => this.snackBar.open('Erreur', 'Fermer', { duration: 3000 })
    });
  }

  refuser(id: number): void {
    this.http.patch(`${environment.apiUrl}/conges/${id}/refuser`, { commentaire: 'Refuse' }).subscribe({
      next: () => { this.snackBar.open('Demande refusee', 'Fermer', { duration: 3000 }); this.loadConges(); },
      error: () => this.snackBar.open('Erreur', 'Fermer', { duration: 3000 })
    });
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }
}
