
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

import { AuthService } from '../../services/auth/auth.service';
import { LoginComponent } from '../login/login.component';

@Component({
  selector: 'app-profilecard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule
  ],
  templateUrl: './profilecard.component.html',
  styleUrls: ['./profilecard.component.scss'],
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule]
})
export class ProfilecardComponent {
  private auth = inject(AuthService);
  private dialog = inject(MatDialog);

  /** Reactive streams */
  currentUser$ = this.auth.currentUser$;
  isLoggedIn$ = this.auth.isLoggedIn$;

  openLogin(): void {
    this.dialog.open(LoginComponent);
  }

  logout(): void {
    this.auth.logout();
  }
}