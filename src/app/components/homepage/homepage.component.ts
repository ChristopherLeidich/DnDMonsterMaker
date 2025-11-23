import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { AdmindashboardComponent } from "../admindashboard/admindashboard.component";

@Component({
  selector: 'app-homepage',
  imports: [HeaderComponent, AdmindashboardComponent],
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.scss'
})
export class HomepageComponent {

}
