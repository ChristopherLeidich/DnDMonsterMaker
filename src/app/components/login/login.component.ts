import { Component, inject, Optional } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
  MatDialog,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RegisterComponent } from '../register/register.component';
import { AuthService } from '../../services/auth/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

export interface DialogData {
  name: string;
  password: string;
}

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  imports: [MatButtonModule, MatFormFieldModule, MatInputModule, FormsModule, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle, MatDialogModule, CommonModule],
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) { }

  readonly dialogRef = inject(MatDialogRef<LoginComponent>);
  readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  readonly dialog = inject(MatDialog);

  onNoClick(): void {
    this.dialogRef.close();
  }

  openRegister(): void {
    const dialogRef = this.dialog.open(RegisterComponent);
    dialogRef.afterClosed().subscribe((result: undefined) => {
      console.log('The dialog was closed');
      if (result !== undefined) {
        this.username = result;
      }
    });
  }

  submit(): void {
    this.auth.login(this.username, this.password).subscribe({
      next: (res) => {
        this.auth.setLoggedInUser(res.user);
        this.dialogRef.close();
        this.router.navigate(['homepage']);
      },
      error: (err) => {
        console.error("Login failed", err);
      }
    });
  }
}
