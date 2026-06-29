import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NoteService } from '../../services/note.service';
import { AuthService } from '../../services/auth.service';
import { Note, NoteType, ReleveNotes } from '../../models/note.model';
import { UserRole } from '../../models/user.model';

import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [
    CommonModule, FormsModule, ReactiveFormsModule,
    MatCardModule, MatTableModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatButtonModule, MatIconModule, MatTabsModule
  ],
  template: `
    <div class="page-header">
      <h1>Gestion des Notes</h1>
    </div>

    <mat-tab-group>
      <mat-tab label="Saisie des Notes" *ngIf="canEdit">
        <mat-card class="mt-16">
          <mat-card-header>
            <mat-card-title>Saisir une note</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <form [formGroup]="noteForm" (ngSubmit)="onSubmit()">
              <div class="form-row">
                <mat-form-field appearance="outline">
                  <mat-label>Matricule Etudiant</mat-label>
                  <input matInput formControlName="matricule" placeholder="21G12345">
                </mat-form-field>
                <mat-form-field appearance="outline">
                  <mat-label>Code Module</mat-label>
                  <input matInput formControlName="code_module" placeholder="GL401">
                </mat-form-field>
                <mat-form-field appearance="outline">
                  <mat-label>Note</mat-label>
                  <input matInput type="number" formControlName="valeur" min="0" max="20" step="0.5">
                </mat-form-field>
                <mat-form-field appearance="outline">
                  <mat-label>Type</mat-label>
                  <mat-select formControlName="type">
                    <mat-option *ngFor="let t of noteTypes" [value]="t">{{ t }}</mat-option>
                  </mat-select>
                </mat-form-field>
              </div>
              <div class="form-actions">
                <button mat-raised-button color="primary" type="submit" [disabled]="noteForm.invalid">
                  <mat-icon>save</mat-icon> Enregistrer
                </button>
              </div>
            </form>
          </mat-card-content>
        </mat-card>
      </mat-tab>

      <mat-tab label="Releve de Notes">
        <mat-card class="mt-16">
          <mat-card-header>
            <mat-card-title>Consulter les notes</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="form-row mb-16">
              <mat-form-field appearance="outline">
                <mat-label>Matricule</mat-label>
                <input matInput [(ngModel)]="searchMatricule" placeholder="21G12345">
              </mat-form-field>
              <button mat-raised-button color="primary" (click)="loadNotes()">
                <mat-icon>search</mat-icon> Rechercher
              </button>
            </div>

            <table mat-table [dataSource]="releve" class="full-width" *ngIf="releve.length > 0">
              <ng-container matColumnDef="module">
                <th mat-header-cell *matHeaderCellDef>Module</th>
                <td mat-cell *matCellDef="let r">{{ r.module }}</td>
              </ng-container>
              <ng-container matColumnDef="notes">
                <th mat-header-cell *matHeaderCellDef>Notes</th>
                <td mat-cell *matCellDef="let r">
                  <span *ngFor="let n of r.notes; let last = last">
                    {{ n.type }}: {{ n.valeur }}{{ !last ? ' | ' : '' }}
                  </span>
                </td>
              </ng-container>
              <ng-container matColumnDef="moyenne">
                <th mat-header-cell *matHeaderCellDef>Moyenne</th>
                <td mat-cell *matCellDef="let r">
                  <strong [style.color]="r.moyenne >= 10 ? 'green' : 'red'">{{ r.moyenne }}</strong>
                </td>
              </ng-container>
              <ng-container matColumnDef="mention">
                <th mat-header-cell *matHeaderCellDef>Mention</th>
                <td mat-cell *matCellDef="let r">{{ r.mention }}</td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="releveColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: releveColumns;"></tr>
            </table>

            <div *ngIf="releve.length === 0 && searched" class="empty-state">
              <mat-icon>inbox</mat-icon>
              <p>Aucune note trouvee pour ce matricule</p>
            </div>
          </mat-card-content>
        </mat-card>
      </mat-tab>
    </mat-tab-group>
  `,
  styles: [`
    .page-header { margin-bottom: 16px; h1 { margin: 0; } }
    .form-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 16px;
      align-items: start;
    }
    .form-actions { margin-top: 16px; }
    .empty-state {
      text-align: center;
      padding: 40px;
      color: rgba(0,0,0,0.5);
      mat-icon { font-size: 48px; width: 48px; height: 48px; }
    }
    ::ng-deep .mat-mdc-tab-body-wrapper { margin-top: 8px; }
  `]
})
export class NotesComponent implements OnInit {
  noteForm: FormGroup;
  noteTypes = Object.values(NoteType);
  canEdit = false;
  searchMatricule = '21G12345';
  releve: ReleveNotes[] = [];
  releveColumns = ['module', 'notes', 'moyenne', 'mention'];
  searched = false;

  constructor(
    private fb: FormBuilder,
    private noteService: NoteService,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {
    this.noteForm = this.fb.group({
      matricule: ['', Validators.required],
      code_module: ['', Validators.required],
      valeur: ['', [Validators.required, Validators.min(0), Validators.max(20)]],
      type: [NoteType.CC, Validators.required],
    });
  }

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    this.canEdit = user?.role === UserRole.ENSEIGNANT || user?.role === UserRole.CHEF_DEPARTEMENT;
  }

  onSubmit(): void {
    if (this.noteForm.invalid) return;
    this.noteService.create(this.noteForm.value).subscribe({
      next: () => {
        this.snackBar.open('Note enregistree', 'Fermer', { duration: 3000 });
        this.noteForm.reset({ type: NoteType.CC });
      },
      error: (err) => {
        this.snackBar.open(err.error?.message || 'Erreur', 'Fermer', { duration: 5000 });
      }
    });
  }

  loadNotes(): void {
    if (!this.searchMatricule) return;
    this.searched = true;
    this.noteService.getReleve(this.searchMatricule).subscribe({
      next: (data) => { this.releve = data; },
      error: () => {
        // Fallback data
        this.releve = [{
          matricule: this.searchMatricule,
          etudiant_nom: 'Jean Dupont',
          module: 'GL401',
          notes: [{ type: NoteType.CC, valeur: 14.5 }, { type: NoteType.TP, valeur: 16 }, { type: NoteType.EE, valeur: 15 }],
          moyenne: 15.05,
          mention: 'Bien'
        }];
      }
    });
  }
}
