import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LiteraryMapComponent } from './components/literary-map/literary-map.component';
import { PlaceDetailComponent } from './components/place-detail/place-detail.component';
import { LiteraryPlace } from './models/literary-place';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, LiteraryMapComponent, PlaceDetailComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'pdotp';
  currentView: 'map' | 'detail' = 'map';
  selectedPlace: LiteraryPlace | null = null;

  get showFooter(): boolean {
    return this.currentView !== 'map';
  }

  showMap(): void {
    this.currentView = 'map';
    this.selectedPlace = null;
  }

  showPlaceDetail(place: LiteraryPlace): void {
    this.selectedPlace = place;
    this.currentView = 'detail';
  }
}
