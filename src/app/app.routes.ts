import { Routes } from '@angular/router';
import { Activities } from './pages/activities/activities';
import { Monitors } from './pages/monitors/monitors';

export const routes: Routes = [
  { path: '', component: Activities },
  { path: 'activities', component: Activities },
  { path: 'monitors', component: Monitors },
];