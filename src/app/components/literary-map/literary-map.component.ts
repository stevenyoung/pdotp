import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import * as L from 'leaflet';
import { LiteraryPlacesService } from '../../services/literary-places.service';
import { LiteraryPlace } from '../../models/literary-place';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-literary-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './literary-map.component.html',
  styleUrl: './literary-map.component.scss'
})
export class LiteraryMapComponent implements OnInit, AfterViewInit, OnDestroy {
  private map!: L.Map;
  private markers: L.Marker[] = [];
  private subscription = new Subscription();
  
  places: LiteraryPlace[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private literaryPlacesService: LiteraryPlacesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadPlaces();
  }

  ngAfterViewInit(): void {
    this.initializeMap();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    if (this.map) {
      this.map.remove();
    }
  }

  loadPlaces(): void {
    this.loading = true;
    this.error = null;
    
    const sub = this.literaryPlacesService.getAllPlaces().subscribe({
      next: (places) => {
        this.places = places.filter(place => place.primary_coordinates);
        this.loading = false;
        if (this.map) {
          this.addMarkersToMap();
        }
      },
      error: (err) => {
        this.error = 'Failed to load literary places';
        this.loading = false;
        console.error('Error loading places:', err);
      }
    });
    
    this.subscription.add(sub);
  }

  private initializeMap(): void {
    this.map = L.map('map', {
      center: [51.505, -0.09],
      zoom: 10
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    this.getUserLocation();

    if (this.places.length > 0) {
      this.addMarkersToMap();
    }
  }

  private getUserLocation(): void {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          this.map.setView([lat, lng], 10);
        },
        (error) => {
          console.warn('Geolocation failed:', error);
          this.map.setView([40.7128, -74.0060], 8);
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 600000
        }
      );
    } else {
      this.map.setView([40.7128, -74.0060], 8);
    }
  }

  private addMarkersToMap(): void {
    this.clearMarkers();
    
    this.places.forEach(place => {
      if (place.primary_coordinates) {
        const marker = L.marker([
          place.primary_coordinates.lat,
          place.primary_coordinates.lng
        ]);
        
        const popupContent = `
          <div class="popup-content">
            <h4>${place.location_name}</h4>
            <p><strong>From:</strong> ${place.work_info?.title} by ${place.work_info?.author}</p>
            <p><strong>Type:</strong> ${place.location_type}</p>
            <p><strong>Quotes:</strong> ${place.quotes.length}</p>
            <button onclick="window.selectPlace('${place.db_key}')" class="btn btn-primary">View Details</button>
          </div>
        `;
        
        marker.bindPopup(popupContent);
        marker.addTo(this.map);
        this.markers.push(marker);
      }
    });
    
    if (this.markers.length > 0) {
      const group = new L.FeatureGroup(this.markers);
      this.map.fitBounds(group.getBounds().pad(0.1));
    }
    
    (window as any).selectPlace = (placeId: string) => {
      this.router.navigate(['/place', placeId]);
    };
  }

  private clearMarkers(): void {
    this.markers.forEach(marker => {
      this.map.removeLayer(marker);
    });
    this.markers = [];
  }
}
