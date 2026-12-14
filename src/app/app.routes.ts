import { Routes } from '@angular/router';
import { LocationsComponent } from './locations/locations';
import { DetailsComponent } from './details/details';
import { NotFoundComponent } from './not-found/not-found';

export const routes: Routes = [
  { path: '', component: LocationsComponent, title: 'Pogodynka – lokalizacje' },
  { path: 'details/:id', component: DetailsComponent, title: 'Pogodynka – szczegóły' },
  { path: '**', component: NotFoundComponent, title: 'Pogodynka – nie znaleziono' },
];