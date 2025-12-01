import { ChangeDetectionStrategy, Component, importProvidersFrom, inject, model, signal } from '@angular/core';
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
import { UserDataService } from '../../services/userdata.service';
import { finalize, map, tap } from 'rxjs';

export interface DialogData {
  name: string;
  password: string;
}

@Component({
  selector: 'login-component',
  templateUrl: './login.component.html',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatButtonModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogClose,
    MatDialogModule,
  ],
  providers: [UserDataService]
})

export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router, private userDataService: UserDataService) { }

  readonly dialogRef = inject(MatDialogRef<LoginComponent>);
  readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  readonly dialog = inject(MatDialog);

  onNoClick(): void {
    this.dialogRef.close();
  }

  openRegister(): void {
    const dialogRef = this.dialog.open(RegisterComponent, {
      data: { username: this.username, password: this.password },
    });
    dialogRef.afterClosed().subscribe((result: undefined) => {
      console.log('The dialog was closed');
      if (result !== undefined) {
        this.username = result;
      }
    });
  }


  onLogin() {
    this.errorMessage = '';
    if (!this.username || !this.password) {
      this.errorMessage = 'Please enter username and password';
      return;
    }

    this.authService.login(this.username, this.password)
      .pipe(
        map(res => res?.token ?? null),
        tap(token => {
          if (token) {
            // Make setToken public on the service; the service should be the single place to persist tokens.
            this.authService.setToken(token);
          }
        }),
        finalize(() => { /* loading = false */ })
      )
      .subscribe({
        next: token => {
          if (token) {
            this.dialogRef.close();
            this.router.navigate(['/homepage']);
          } else {
            this.errorMessage = 'Login failed: no token returned';
          }
        },
        error: err => {
          this.errorMessage = err?.status === 401 ? 'Invalid username or password' : 'Login failed. Please try again';
        }
      });
  }
}
