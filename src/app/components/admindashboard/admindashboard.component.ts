import { Component, effect, inject, ViewChild, AfterViewInit, ChangeDetectionStrategy, model } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBarModule } from '@angular/material/snack-bar';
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
/*import { UserDataService } from '../../services/userdata.service';
import { UserData } from '../../models/userdata.model';
import { AuthService } from '../../services/auth/auth.service'; */
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-admindashboard',
  imports: [MatTableModule, MatPaginatorModule, MatSnackBarModule, MatButtonModule, MatCardModule, CommonModule, RouterModule, MatFormFieldModule, MatInputModule, FormsModule, MatIconModule],
  templateUrl: './admindashboard.component.html',
  styleUrl: './admindashboard.component.scss'
})
export class AdmindashboardComponent {
  readonly username = model('');
  readonly password = model('');
  readonly dialog = inject(MatDialog);
  //userservices = inject(UserDataService)
  snackBar = inject(MatSnackBarModule);

  displayedColumns: string[] = ['id', 'name', 'email', 'is_dm', 'is_admin', 'player_list', 'actions'];

  //dataSourceUserData = new MatTableDataSource<UserData>();

  totalItems: number = 0;
  pageSize: number = 10;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  //userData = this.userservices.userData();


  constructor(private _dialog: MatDialog, /*public authService: AuthService*/) {
    //this.userservices.getUserData();


    effect(() => {
      //const users = this.userservices.userData();
      //this.dataSourceUserData.data = users;
    });

  }

  copyToClipboard(text: string) {
    navigator.clipboard.writeText(text).then(() => {
      // Optional: Feedback für den User
      // z.B. Snackbar oder alert('Kopiert!')
    });
  }

  /*   get isLoggedIn(): boolean {
      return this.authService.isAuthenticated();
    } */

  /*   deleteUser(id: number) {
      if (confirm('Willst du diesen User wirklich löschen?')) {
        this.userservices.deleteUser(id);
      }
    } */

  /*   onPageChange(event: any) {
      this.pageSize = event.pageSize;
      this.dataSourceUserData.paginator = this.paginator;
    } */

  /*   ngAfterViewInit() {
      // Ensure the paginator is linked to the dataSource after the view has been initialized
      this.dataSourceUserData.paginator = this.paginator;
    } */


  onLogout(): void {
    //this.authService.logout();
    // Optional: Seite neu laden oder zur Login-Seite navigieren
    window.location.reload();
    // oder: this.router.navigate(['/login']);
  }
}
