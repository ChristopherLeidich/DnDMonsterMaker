import { Component, effect, inject, ViewChild, AfterViewInit, ChangeDetectionStrategy, model } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
//import { LoginComponent } from "../login/login.component";
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { UserdataService } from '../../services/userdata.service';
import { UserData } from '../../models/userdata.model';
import { AuthService } from '../../services/auth/auth.service';
import { MatIconModule } from '@angular/material/icon';
import { catchError, of } from 'rxjs';
import { UserRole } from '../../models/userdata.model';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';


@Component({
  selector: 'app-admindashboard',
  imports: [MatTableModule, MatPaginatorModule, MatButtonModule, MatCardModule, CommonModule, RouterModule, MatFormFieldModule, MatInputModule, FormsModule, MatIconModule, MatSelectModule, MatOptionModule],
  templateUrl: './admindashboard.component.html',
  styleUrl: './admindashboard.component.scss'
})
export class AdmindashboardComponent {
  readonly username = model('');
  readonly password = model('');
  readonly roles: UserRole[] = ['user', 'moderator', 'admin'];
  userservices = inject(UserdataService);
  snackBar = inject(MatSnackBar);

  displayedColumns: string[] = ['id', 'username', 'email', 'role', 'bio', 'gender', 'avatarUrl', 'delete'];

  dataSourceUserData = new MatTableDataSource<UserData>();
  authService = inject(AuthService);
  isLoggedIn$ = this.authService.currentUser$;
  errorMessage = '';
  totalItems: number = 0;
  pageSize: number = 10;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  userData = toSignal(
    this.userservices.getAllUsers().pipe(
      catchError((err) => {
        if (err.status === 401 || err.status === 403) {
          this.errorMessage = 'You must be logged in as an admin to view this page.';
        } else {
          this.errorMessage = 'Failed to load users.';
        }
        return of([]);
      })
    ),
    { initialValue: [] }
  );


  constructor() {


    effect(() => {
      this.dataSourceUserData.data = this.userData();
    });

  }

  copyToClipboard(text: string) {
    navigator.clipboard.writeText(text).then(() => {
      // Optional: Feedback für den User
      // z.B. Snackbar oder alert('Kopiert!')
    });
  }

  ngAfterViewInit() {
    this.dataSourceUserData.paginator = this.paginator;
  }

  updateRole(user: UserData, newRole: UserRole) {
    this.userservices.updateUserRole(user.id || user.id!, newRole).subscribe({
      next: (updatedUser) => {
        user.role = updatedUser.role; // instant UI update
      },
      error: () => {
        this.snackBar.open('Failed to update role', 'Close', {
          duration: 3000
        });
      }
    });
  }

  deleteUser(user: UserData) {
    this.userservices.deleteUser(user.id || user.id!).subscribe({
      next: () => {
        // Entferne den Benutzer aus der lokalen Datenquelle
        this.dataSourceUserData.data = this.dataSourceUserData.data.filter(u => u.id !== user.id);
      },
      error: () => {
        this.snackBar.open('Failed to delete user', 'Close', {
          duration: 3000
        });
      }
    });
  }

  onLogout(): void {
    //this.authService.logout();
    // Optional: Seite neu laden oder zur Login-Seite navigieren
    window.location.reload();
    // oder: this.router.navigate(['/login']);
  }
}
