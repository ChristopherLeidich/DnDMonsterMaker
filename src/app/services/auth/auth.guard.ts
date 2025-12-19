import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { LoginComponent } from '../../components/login/login.component';
import { MatDialog } from '@angular/material/dialog';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {

  constructor(
    private auth: AuthService,
    private router: Router,
    private dialog: MatDialog
  ) { }

  canActivate(): boolean {
    if (!this.auth.isAuthenticated()) {

      this.dialog.open(LoginComponent, {
        width: '400px',
        disableClose: true
      });

      return false;
    }

    return true;
  }
}