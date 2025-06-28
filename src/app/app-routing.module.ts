// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LiteraryMapComponent } from './components/literary-map/literary-map.component';
import { PlaceDetailComponent } from './components/place-detail/place-detail.component';

const routes: Routes = [
  { path: '', redirectTo: '/map', pathMatch: 'full' },
  { path: 'map', component: LiteraryMapComponent },
  { path: 'places/:id', component: PlaceDetailComponent },
  { path: '**', redirectTo: '/map' } // Wildcard route for 404s
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    enableTracing: false, // Set to true for debugging
    scrollPositionRestoration: 'top'
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
