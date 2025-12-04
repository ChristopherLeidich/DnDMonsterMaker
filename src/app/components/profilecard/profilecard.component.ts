import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { LoginComponent } from '../login/login.component';
import { AuthService } from '../../services/auth/auth.service';
import { Router } from '@angular/router';
import { UserData } from '../../models/userdata.model';

@Component({
  selector: 'app-profilecard',
  templateUrl: './profilecard.component.html',
  styleUrls: ['./profilecard.component.scss'],
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule]
})
export class ProfilecardComponent implements OnInit {
  private authService = inject(AuthService);
  private dialog = inject(MatDialog);
  private router = inject(Router);


  // Expose the signal directly for the template
  currentUserSignal = this.authService.currentUserSignal;

  get isLoggedIn(): boolean {
    return this.authService.isAuthenticated();
  }

  get currentUser(): UserData | null {
    return this.currentUserSignal();
  }

  get currentUserProfile() {
    return this.currentUser?.profile ?? null;
  }

  ngOnInit(): void {
    // Optionally fetch updated user info from /me endpoint
    if (this.isLoggedIn) {
      this.authService.getCurrentUser().subscribe();
    }
  }

  openLogin(): void {
    const dialogRef = this.dialog.open(LoginComponent);
    dialogRef.afterClosed().subscribe(() => {
      // Auth state updates automatically via signal
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/homepage']);
  }
}