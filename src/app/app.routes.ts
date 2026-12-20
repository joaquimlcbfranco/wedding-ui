import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Rsvp } from './pages/rsvp/rsvp';
import { Invite } from './pages/invite/invite';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'rsvp', component: Rsvp },
  { path: 'invite', component: Invite },
  { path: 'convite', redirectTo: 'invite', pathMatch: 'full' },
  { path: '**', redirectTo: '' },
];
