import { Routes } from '@angular/router';
import { HomepageComponent } from './components/homepage/homepage.component';
import { AdminpageComponent } from './components/adminpage/adminpage.component';
import { AuthGuard } from './services/auth/auth.guard';

export const routes: Routes = [
    { path: 'admin', canActivate: [AuthGuard], component: AdminpageComponent },
    { path: '', redirectTo: '/homepage', pathMatch: 'full' },
    { path: 'homepage', component: HomepageComponent },
];
