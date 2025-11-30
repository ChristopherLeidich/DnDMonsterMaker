import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { AdmindashboardComponent } from '../admindashboard/admindashboard.component';

@Component({
  selector: 'app-adminpage',
  imports: [CommonModule, RouterModule, HeaderComponent, AdmindashboardComponent],
  templateUrl: './adminpage.component.html',
  styleUrl: './adminpage.component.scss'
})
export class AdminpageComponent {

}
