import { Routes } from '@angular/router';
import { HomepageComponent } from './components/homepage/homepage.component';
import { AdminpageComponent } from './components/adminpage/adminpage.component';

export const routes: Routes = [
    { path: 'homepage', component: HomepageComponent },
    { path: 'admin', component: AdminpageComponent }
];
