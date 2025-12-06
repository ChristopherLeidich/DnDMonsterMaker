import { Routes } from '@angular/router';
import { HomepageComponent } from './components/homepage/homepage.component';
import { AdminpageComponent } from './components/adminpage/adminpage.component';
import { AuthGuard } from './services/auth/auth.guard';
import { LoginComponent } from './components/login/login.component';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'admin', canActivate: [AuthGuard], loadComponent: () => import('./components/adminpage/adminpage.component').then(m => m.AdminpageComponent) },
    { path: '', loadComponent: () => import('./components/homepage/homepage.component').then(m => m.HomepageComponent) }
];
