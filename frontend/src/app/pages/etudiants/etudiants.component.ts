import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { EtudiantService } from '../../services/etudiant.service';
import { Etudiant } from '../../models/etudiant.model';

import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-etudiants',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatCardModule, MatTableModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, MatDialogModule, MatProgressSpinnerModule, MatChipsModule
  ],
  template: `
    <div class="page-header">
      <h1>Gestion des Etudiants</h1>
      <button mat-raised-button color="primary" (click)="showForm = !showForm">
        <mat-icon>add</mat-icon> Nouvel Etudiant
      </button>
    </div>

    <!-- Search -->
    <mat-form-field appearance="outline" class="full-width mb-16">
      <mat-label>Rechercher un etudiant</mat-label>
      <input matInput [formControl]="searchControl" placeholder="Nom, prenom ou matricule...">
      <mat-icon matSuffix>search</mat-icon>
    </mat-form-field>

    <!-- Add Form -->
    <mat-card *ngIf="showForm" class="mb-16">
      <mat-card-header>
        <mat-card-title>Nouvel Etudiant</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <form [formGroup]="etudiantForm" (ngSubmit)="onSubmit()">
          <div class="form-row">
            <mat-form-field appearance="outline">
              <mat-label>Matricule</mat-label>
              <input matInput formControlName="matricule" placeholder="21G12345">
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Nom</mat-label>
              <input matInput formControlName="nom">
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Prenom</mat-label>
              <input matInput formControlName="prenom">
            </mat-form-field>
          </div>
          <div class="form-row">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email</mat-label>
              <input matInput type="email" formControlName="email">
            </mat-form-field>
          </div>
          <div class="form-actions">
            <button mat-button type="button" (click)="showForm = false">Annuler</button>
            <button mat-raised-button color="primary" type="submit" [disabled]="etudiantForm.invalid">
              Enregistrer
            </button>
          </div>
        </form>
      </mat-card-content>
    </mat-card>

    <!-- Table -->
    <div class="table-container">
      <mat-card>
        <table mat-table [dataSource]="etudiants" class="full-width">
          <ng-container matColumnDef="matricule">
            <th mat-header-cell *matHeaderCellDef>Matricule</th>
            <td mat-cell *matCellDef="let e">{{ e.matricule }}</td>
          </ng-container>
          <ng-container matColumnDef="nom">
            <th mat-header-cell *matHeaderCellDef>Nom</th>
            <td mat-cell *matCellDef="let e">{{ e.nom }} {{ e.prenom }}</td>
          </ng-container>
          <ng-container matColumnDef="email">
            <th mat-header-cell *matHeaderCellDef>Email</th>
            <td mat-cell *matCellDef="let e">{{ e.email }}</td>
          </ng-container>
          <ng-container matColumnDef="filiere">
            <th mat-header-cell *matHeaderCellDef>Filiere</th>
            <td mat-cell *matCellDef="let e">{{ e.filiere || '-' }}</td>
          </ng-container>
          <ng-container matColumnDef="niveau">
            <th mat-header-cell *matHeaderCellDef>Niveau</th>
            <td mat-cell *matCellDef="let e">
              <mat-chip-listbox>
                <mat-chip-option [selected]="true" color="primary">{{ e.niveau || 'N/A' }}</mat-chip-option>
              </mat-chip-listbox>
            </td>
          </ng-container>
          <ng-container matColumnDef="statut">
            <th mat-header-cell *matHeaderCellDef>Statut</th>
            <td mat-cell *matCellDef="let e">
              <span class="status-badge" [class.active]="e.statut === 'actif'">{{ e.statut }}</span>
            </td>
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
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      h1 { margin: 0; }
    }
    .form-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
    }
    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 16px;
    }
    .status-badge {
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      text-transform: uppercase;
      background: #ffebee;
      color: #c62828;
      &.active { background: #e8f5e9; color: #2e7d32; }
    }
    .loading-row {
      display: flex;
      justify-content: center;
      padding: 24px;
    }
    ::ng-deep .mat-mdc-form-field { width: 100%; }
  `]
})
export class EtudiantsComponent implements OnInit {
  etudiants: Etudiant[] = [];
  displayedColumns = ['matricule', 'nom', 'email', 'filiere', 'niveau', 'statut'];
  loading = false;
  showForm = false;
  etudiantForm: FormGroup;
  searchControl = this.fb.control('');

  constructor(
    private etudiantService: EtudiantService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.etudiantForm = this.fb.group({
      matricule: ['', Validators.required],
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telephone: [''],
      filiere: [''],
      niveau: [''],
    });
  }

  ngOnInit(): void {
    this.loadEtudiants();

    this.searchControl.valueChanges.subscribe(value => {
      if (value && value.length > 2) {
        this.etudiantService.search(value).subscribe({
          next: (data) => this.etudiants = data,
        });
      } else if (!value) {
        this.loadEtudiants();
      }
    });
  }

  loadEtudiants(): void {
    this.loading = true;
    this.etudiantService.getAll().subscribe({
      next: (res) => {
        this.etudiants = res.data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        // Donnees de fallback si l'API n'est pas disponible
        this.etudiants = [
          { matricule: '21G12345', nom: 'Dupont', prenom: 'Jean', email: 'jean@enspd.com', filiere: 'Genie Logiciel', niveau: 'M1', statut: 'actif' },
          { matricule: '21G12346', nom: 'Martin', prenom: 'Sophie', email: 'sophie@enspd.com', filiere: 'Genie Civil', niveau: 'M2', statut: 'actif' },
          { matricule: '21G12347', nom: 'Bernard', prenom: 'Lucas', email: 'lucas@enspd.com', filiere: 'Genie Electrique', niveau: 'L3', statut: 'actif' },
        ];
      }
    });
  }

  onSubmit(): void {
    if (this.etudiantForm.invalid) return;
    this.etudiantService.create(this.etudiantForm.value).subscribe({
      next: () => {
        this.snackBar.open('Etudiant cree avec succes', 'Fermer', { duration: 3000 });
        this.showForm = false;
        this.etudiantForm.reset();
        this.loadEtudiants();
      },
      error: (err) => {
        this.snackBar.open(err.error?.message || 'Erreur lors de la creation', 'Fermer', { duration: 5000 });
      }
    });
  }
}
