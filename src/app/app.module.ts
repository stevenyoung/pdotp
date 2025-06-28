// src/app/app.module.ts (Traditional NgModule approach)
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LiteraryMapComponent } from './components/literary-map/literary-map.component';
import { PlaceDetailComponent } from './components/place-detail/place-detail.component';
import { LiteraryPlacesService } from './services/literary-places.service';

@NgModule({
  declarations: [],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    AppComponent,
    LiteraryMapComponent,
    PlaceDetailComponent
  ],
  providers: [
    provideHttpClient(withInterceptorsFromDi()),
    LiteraryPlacesService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
