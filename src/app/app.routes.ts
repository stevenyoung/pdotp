import { Routes } from '@angular/router';
import { LiteraryMapComponent } from './components/literary-map/literary-map.component';
import { PlaceDetailComponent } from './components/place-detail/place-detail.component';
import { PlaceFormComponent } from './components/place-form/place-form.component';

export const routes: Routes = [
  { path: '', redirectTo: '/map', pathMatch: 'full' },
  { path: 'map', component: LiteraryMapComponent },
  { path: 'place/:id', component: PlaceDetailComponent },
  { path: 'place/add', component: PlaceFormComponent },
  { path: 'place/edit/:id', component: PlaceFormComponent },
  { path: '**', redirectTo: '/map' }
];
