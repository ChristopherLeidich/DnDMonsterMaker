import { Routes } from '@angular/router';
import { HomepageComponent } from './components/homepage/homepage.component';
import { AdminpageComponent } from './components/adminpage/adminpage.component';
<<<<<<< HEAD
import { StatblockComponent } from './components/statblock/statblock.component';
import { MonsterListComponent } from './components/monster-list/monster-list.component';
import { MonsterEditorComponent } from './components/monster-editor/monster-editor.component';


export const routes: Routes = [
  { path: 'homepage', component: HomepageComponent },
  { path: 'admin', component: AdminpageComponent },
  { path: 'monster-list', component: MonsterListComponent },
  { path: 'monster/new', component: MonsterEditorComponent },
  { path: 'monster/:id/edit', component: MonsterEditorComponent },
  { path: 'monster/:id', component: StatblockComponent },
  { path: 'statblock', component: StatblockComponent },
  { path: '', redirectTo: '/homepage', pathMatch: 'full' }
=======
import { AuthGuard } from './services/auth/auth.guard';

export const routes: Routes = [
    { path: 'admin', canActivate: [AuthGuard], component: AdminpageComponent },
    { path: '', redirectTo: '/homepage', pathMatch: 'full' },
    { path: 'homepage', component: HomepageComponent },
>>>>>>> 5_login_new
];
