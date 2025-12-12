
import { Component, effect, inject, Input, model, Optional, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { UserData, UserProfile } from '../../models/userdata.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { LoginComponent } from '../login/login.component';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/auth/auth.service';
import { MatIconModule } from "@angular/material/icon";
import { UserdataService } from '../../services/userdata.service';

@Component({
  selector: 'app-profilecard',
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatDialogModule],
  templateUrl: './profilecard.component.html',
  styleUrls: ['./profilecard.component.scss']
})
export class ProfilecardComponent {

  authService = inject(AuthService);
  userdataService = inject(UserdataService);
  isLoggedIn = this.authService.checkLoggedInUser();
  userToken = this.authService.getToken();
  currentUser = <UserData>{};
  dialog = inject(MatDialog);

  isLoggedIn$ = this.authService.checkLoggedInUser();

  openLogin(): void {
    const dialogRef = this.dialog.open(LoginComponent);
  }

  logout(): void {
    this.authService.logout();
  }


  ngOnInit() {
    const user = this.authService.getLoggedInUser();
    if (user) {
      this.currentUser = user;
      console.log("Loaded user from AuthService:", user);
    } else {
      console.log("No user logged in");
    };
  }
}