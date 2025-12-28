import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatDialog, MatDialogRef, MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { RegisterComponent } from '../register/register.component';
import { AuthService } from '../../services/auth/auth.service';

export interface DialogData {
  name: string;
  password: string;
}

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ]
})
export class LoginComponent implements OnInit {
  username = '';
  password = '';
  errorMessage = '';
  loading: boolean = false;

  loading = false;
  errorMessage = '';

  // dialogRef = inject(MatDialogRef);
  dialog = inject(MatDialog);
  auth = inject(AuthService);
  data = inject<DialogData>(MAT_DIALOG_DATA);

  constructor(
    private router: Router,
    private dialogRef: MatDialogRef<LoginComponent>
  ) {
  }

  ngOnInit(): void {
  }

  onClose(): void {
    this.dialogRef.close();
  }

  openRegister(): void {
    const dialogRef = this.dialog.open(RegisterComponent);

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.username = result;
      }
    });
  }

  submit(): void {
    if (!this.username || !this.password) {
      this.errorMessage = 'Please enter a username and password.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.auth.login(this.username, this.password).subscribe({
      next: () => {
        this.dialogRef.close();    // login successful → close dialog
        this.router.navigate(['homepage']);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage =
          err.error?.message || 'Invalid username or password.';
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}