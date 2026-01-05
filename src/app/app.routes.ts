import { Routes } from '@angular/router';
import { HomepageComponent } from './components/homepage/homepage.component';
import { AdminpageComponent } from './components/adminpage/adminpage.component';
import { StatblockComponent } from './components/statblock/statblock.component';
import { MonsterListComponent } from './components/monster-list/monster-list.component';
import { MonsterEditorComponent } from './components/monster-editor/monster-editor.component';
import { AuthGuard } from './services/auth/auth.guard';

export const routes: Routes = [
  { path: '', component: HomepageComponent },
  { path: 'homepage', redirectTo: '', pathMatch: 'full' },
  { path: 'admin', canActivate: [AuthGuard], component: AdminpageComponent },
  { path: 'monster-list', component: MonsterListComponent },
  { path: 'monster/create', component: MonsterEditorComponent },
  { path: 'monster/:id/edit', component: MonsterEditorComponent },
  { path: 'monster/:id', component: StatblockComponent },
  { path: 'statblock', component: StatblockComponent },
  { path: '**', redirectTo: '' }
];