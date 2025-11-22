import { Component, effect, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { UserData } from '../../models/userdata.model';
import { UserDataService } from '../../services/userdata.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-profilecard',
  imports: [CommonModule, MatCardModule],
  templateUrl: './profilecard.component.html',
  styleUrls: ['./profilecard.component.scss']
})
export class ProfilecardComponent {
  @Input() user: UserData | null = null;
  userservices = inject(UserDataService)
  constructor(private _dialog: MatDialog, /* public authService: AuthService */) {
    this.userservices.getUserData();


    effect(() => {
      const users = this.userservices.userData();
    });

  }

}