<<<<<<< HEAD
import { Component, effect, inject, Input, model } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { UserData, UserProfile } from '../../models/userdata.model';
import { UserDataService } from '../../services/userdata.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { LoginComponent } from '../login/login.component';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/auth/auth.service';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-profilecard',
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIcon],
=======
import { Component, effect, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { UserData } from '../../models/userdata.model';
import { UserDataService } from '../../services/userdata.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-profilecard',
  imports: [CommonModule, MatCardModule],
>>>>>>> bec564a (added profile card component and fixed admindashboard)
  templateUrl: './profilecard.component.html',
  styleUrls: ['./profilecard.component.scss']
})
export class ProfilecardComponent {
  @Input() user: UserData | null = null;

  authService = inject(AuthService);
  userDataService = inject(UserDataService);

  currentUser: UserData | null = null;
  currentUserProfile: UserProfile | null = null;
  isLoggedIn = false;

  constructor(private dialog: MatDialog) {
    // Subscribe to auth state
    effect(() => {
      // Derive logged-in state from the public getCurrentUser() method
      this.authService.getCurrentUser().subscribe(user => {
        this.isLoggedIn = !!user;
        this.currentUser = user ?? null;
        this.currentUserProfile = user?.profile ?? null;
      });
    });
  }

  openLogin(): void {
    const dialogRef = this.dialog.open(LoginComponent);
    dialogRef.afterClosed().subscribe(() => {
      // Auth state will update automatically via effect
    });
  }

  logout(): void {
    this.authService.logout();
    this.currentUser = null;
  }
}