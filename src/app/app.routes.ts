import { Routes } from '@angular/router';
import { Home } from './pages/home/home.component';
import { Destinations } from './pages/destinations/destinations.component';
import { Packages } from './pages/packages/packages.component';
import { Contact } from './pages/contact/contact.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'destinations', component: Destinations },
  { path: 'packages', component: Packages },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: 'home' }
];
