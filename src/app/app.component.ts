import { Component, inject, model } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatCard } from '@angular/material/card';
import { MatCard } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ProfilecardComponent } from './components/profilecard/profilecard.component';
import { LoginComponent } from './components/login/login.component';
import { ProfilecardComponent } from './components/profilecard/profilecard.component';
import { LoginComponent } from './components/login/login.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatSidenav, MatToolbarModule, MatListModule, MatIconModule, CommonModule, RouterModule, MatDialogModule, MatIconModule, ProfilecardComponent, MatSidenavContainer, MatSidenavContent],
  imports: [RouterOutlet, MatSidenav, MatToolbarModule, MatListModule, MatIconModule, CommonModule, RouterModule, MatDialogModule, MatIconModule, ProfilecardComponent, MatSidenavContainer, MatSidenavContent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  standalone: true
})
export class AppComponent {
  readonly username = model('');
  readonly password = model('');
  title = 'dnd_monstermaker';
  readonly dialog = inject(MatDialog);
  openLogin(): void {
    const dialogRef = this.dialog.open(LoginComponent, {
      data: { username: this.username(), password: this.password() },
    });
    dialogRef.afterClosed().subscribe((result: undefined) => {
      console.log('The dialog was closed');
      if (result !== undefined) {
        this.username.set(result);
      }
      window.location.reload();
    });
  }

}
