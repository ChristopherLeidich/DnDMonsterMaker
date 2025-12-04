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
import { catchError, EMPTY, finalize, map, tap } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';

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
    CommonModule
  ],
  providers: [UserDataService]
})

export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';
  loading: boolean = false;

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

    this.loading = true;
    this.authService.login(this.username, this.password)
      .pipe(
        map((res: any) => res?.token ?? null),   // adjust type if needed
        tap(token => { if (token) this.authService.setToken(token); }),
        catchError((err: HttpErrorResponse) => {
          // Extract message robustly from different backend shapes
          const serverMsg =
            err.error?.message ||       // { message: '...' }
            err.error?.error ||         // { error: '...' }
            (typeof err.error === 'string' ? err.error : null); // plain text body
          // Fallbacks
          if (serverMsg) {
            this.errorMessage = serverMsg;
          } else if (err.status === 0) {
            this.errorMessage = 'Network error: cannot reach server';
          } else if (err.status === 401) {
            this.errorMessage = 'Invalid username or password';
          } else {
            this.errorMessage = `Login failed (${err.status}): ${err.statusText || 'server error'}`;
          }
          return EMPTY; // stop the stream; UI updated by setting this.errorMessage
        }),
        finalize(() => this.loading = false)
      )
      .subscribe(token => {
        if (token) {
          this.dialogRef.close();
          this.router.navigate(['/homepage']);
        } else if (!this.errorMessage) {
          this.errorMessage = 'Login failed: no token returned';
        }
      });
  }
}
