
import { Component, effect, inject, Input, model } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { UserData, UserProfile } from '../../models/userdata.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { LoginComponent } from '../login/login.component';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/auth/auth.service';
import { MatIconModule } from "@angular/material/icon";

@Component({
  selector: 'app-profilecard',
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatDialogModule],
  templateUrl: './profilecard.component.html',
  styleUrls: ['./profilecard.component.scss']
})
export class ProfilecardComponent {
  @Input() user: UserData | null = null;

  authService = inject(AuthService);

  currentUser: UserData | null = null;
  currentUserProfile: UserProfile | null = null;
  isLoggedIn = false;

  constructor(private dialog: MatDialog) {
  }

  openLogin(): void {
    const dialogRef = this.dialog.open(LoginComponent);
    dialogRef.afterClosed().subscribe(() => {
    });
  }

  logout(): void {
    this.authService.logout();
    this.currentUser = null;
  }
}