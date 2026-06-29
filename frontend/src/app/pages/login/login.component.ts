import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  template: `
    <div class="login-container">
      <mat-card class="login-card">
        <mat-card-header class="login-header">
          <mat-card-title>
            <mat-icon color="primary" class="logo-icon">school</mat-icon>
            ENSPD
          </mat-card-title>
          <mat-card-subtitle>Plateforme Universitaire</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email</mat-label>
              <input matInput type="email" formControlName="email" placeholder="exemple@enspd.com">
              <mat-icon matSuffix>email</mat-icon>
              <mat-error *ngIf="loginForm.get('email')?.hasError('required')">Email requis</mat-error>
              <mat-error *ngIf="loginForm.get('email')?.hasError('email')">Email invalide</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Mot de passe</mat-label>
              <input matInput [type]="hidePassword ? 'password' : 'text'" formControlName="mot_de_passe">
              <button mat-icon-button matSuffix type="button" (click)="hidePassword = !hidePassword">
                <mat-icon>{{ hidePassword ? 'visibility_off' : 'visibility' }}</mat-icon>
              </button>
              <mat-error *ngIf="loginForm.get('mot_de_passe')?.hasError('required')">Mot de passe requis</mat-error>
              <mat-error *ngIf="loginForm.get('mot_de_passe')?.hasError('minlength')">Min 8 caracteres</mat-error>
            </mat-form-field>

            <button mat-raised-button color="primary" type="submit" class="full-width login-button" [disabled]="loading">
              <mat-spinner diameter="20" *ngIf="loading"></mat-spinner>
              <span *ngIf="!loading">Connexion</span>
            </button>
          </form>
        </mat-card-content>

        <mat-card-actions class="login-actions">
          <p class="hint-text">Comptes de test disponibles :</p>
          <div class="test-accounts">
            <span class="account-chip" *ngFor="let acc of testAccounts" (click)="fillCredentials(acc)">
              {{ acc.role }}
            </span>
          </div>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .login-container {
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, #1a237e 0%, #283593 50%, #3949ab 100%);
    }
    .login-card {
      width: 100%;
      max-width: 420px;
      padding: 24px;
    }
    .login-header {
      justify-content: center;
      text-align: center;
      margin-bottom: 24px;
    }
    .logo-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      margin-bottom: 8px;
    }
    .login-button {
      margin-top: 16px;
      height: 48px;
      font-size: 16px;
    }
    .login-actions {
      flex-direction: column;
      align-items: center;
    }
    .hint-text {
      color: rgba(0,0,0,0.6);
      font-size: 12px;
      margin-bottom: 8px;
    }
    .test-accounts {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: center;
    }
    .account-chip {
      background: #e8eaf6;
      color: #3f51b5;
      padding: 4px 12px;
      border-radius: 16px;
      font-size: 12px;
      cursor: pointer;
      transition: background 0.2s;
    }
    .account-chip:hover {
      background: #c5cae9;
    }
  `]
})
export class LoginComponent {
  loginForm: FormGroup;
  hidePassword = true;
  loading = false;

  testAccounts = [
    { email: 'admin@enspd.com', role: 'Admin', password: 'password123' },
    { email: 'etudiant@enspd.com', role: 'Etudiant', password: 'password123' },
    { email: 'enseignant@enspd.com', role: 'Enseignant', password: 'password123' },
    { email: 'rh@enspd.com', role: 'RH', password: 'password123' },
    { email: 'secretaire@enspd.com', role: 'Secretariat', password: 'password123' },
  ];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      mot_de_passe: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  fillCredentials(acc: any): void {
    this.loginForm.patchValue({
      email: acc.email,
      mot_de_passe: acc.password
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.loading = true;
    this.authService.login(this.loginForm.value).subscribe({
      next: () => {
        this.snackBar.open('Connexion reussie !', 'Fermer', { duration: 3000, panelClass: 'success-snackbar' });
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;
        const message = err.error?.message || 'Erreur de connexion';
        this.snackBar.open(message, 'Fermer', { duration: 5000, panelClass: 'error-snackbar' });
      }
    });
  }
}
