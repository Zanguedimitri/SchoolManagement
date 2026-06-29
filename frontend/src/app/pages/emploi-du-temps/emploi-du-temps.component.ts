import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

interface Seance {
  jour: string;
  heure_debut: string;
  heure_fin: string;
  module: string;
  type: string;
  salle: string;
}

@Component({
  selector: 'app-emploi-du-temps',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule, MatChipsModule, MatIconModule],
  template: `
    <div class="page-header">
      <h1>Emploi du Temps</h1>
      <p class="subtitle">Semaine 1 - Annee Academique 2024-2025</p>
    </div>

    <div class="edt-container">
      <mat-card *ngFor="let jour of jours" class="jour-card">
        <mat-card-header>
          <mat-card-title>{{ jour }}</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div *ngFor="let seance of getSeancesByJour(jour)" class="seance-item">
            <div class="seance-time">
              <mat-icon>schedule</mat-icon>
              <span>{{ seance.heure_debut }} - {{ seance.heure_fin }}</span>
            </div>
            <div class="seance-details">
              <strong>{{ seance.module }}</strong>
              <mat-chip-listbox>
                <mat-chip-option [selected]="true" color="accent">{{ seance.type }}</mat-chip-option>
              </mat-chip-listbox>
            </div>
            <div class="seance-salle">
              <mat-icon>room</mat-icon>
              <span>{{ seance.salle }}</span>
            </div>
          </div>
          <div *ngIf="getSeancesByJour(jour).length === 0" class="no-seance">
            Aucun cours prevu
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .page-header { margin-bottom: 16px; .subtitle { color: rgba(0,0,0,0.6); } }
    .edt-container { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; }
    .jour-card { 
      mat-card-title { text-transform: capitalize; font-size: 18px; }
    }
    .seance-item {
      background: #f5f5f5;
      border-radius: 8px;
      padding: 12px;
      margin: 8px 0;
      .seance-time { display: flex; align-items: center; gap: 8px; color: #666; font-size: 14px; margin-bottom: 4px; }
      .seance-details { display: flex; justify-content: space-between; align-items: center; margin: 4px 0; }
      .seance-salle { display: flex; align-items: center; gap: 8px; color: #3f51b5; font-size: 13px; }
    }
    .no-seance { text-align: center; color: #999; padding: 16px; }
  `]
})
export class EmploiDuTempsComponent implements OnInit {
  jours = ['LUNDI', 'MARDI', 'MERCREDI', 'JEUDI', 'VENDREDI'];
  seances: Seance[] = [];

  ngOnInit(): void {
    this.seances = [
      { jour: 'LUNDI', heure_debut: '08:00', heure_fin: '10:00', module: 'GL401 - Genie Logiciel Avance', type: 'COURS', salle: 'Salle A101' },
      { jour: 'LUNDI', heure_debut: '10:00', heure_fin: '12:00', module: 'GL402 - Intelligence Artificielle', type: 'TD', salle: 'Salle A102' },
      { jour: 'MARDI', heure_debut: '10:00', heure_fin: '12:00', module: 'GL402 - Intelligence Artificielle', type: 'TP', salle: 'Labo Info 1' },
      { jour: 'MERCREDI', heure_debut: '14:00', heure_fin: '16:00', module: 'MA401 - Mathematiques Avancees', type: 'COURS', salle: 'Amphi A' },
      { jour: 'JEUDI', heure_debut: '08:00', heure_fin: '10:00', module: 'GL401 - Genie Logiciel Avance', type: 'TP', salle: 'Labo Info 1' },
      { jour: 'VENDREDI', heure_debut: '14:00', heure_fin: '16:00', module: 'GL403 - Securite Informatique', type: 'COURS', salle: 'Salle A101' },
    ];
  }

  getSeancesByJour(jour: string): Seance[] {
    return this.seances.filter(s => s.jour === jour);
  }
}
