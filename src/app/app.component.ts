import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LiteraryMapComponent } from './components/literary-map/literary-map.component';
import { PlaceDetailComponent } from './components/place-detail/place-detail.component';
import { LiteraryPlace } from './models/literary-place';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, LiteraryMapComponent, PlaceDetailComponent],
  template: `
    <div class="app-container">
      <!-- App Header -->
      <header class="app-header" [class.hidden]="currentView === 'map'">
        <div class="header-content">
          <h1 class="app-title" (click)="showMap()">
            📚 Literary Places
          </h1>
          <nav class="main-nav">
            <button 
              [class.active]="currentView === 'map'"
              (click)="showMap()"
              class="nav-btn">Map</button>
            <a href="#" class="contribute-link">Contribute</a>
            <a href="#" class="about-link">About</a>
          </nav>
        </div>
      </header>

      <!-- Main Content -->
      <main class="main-content">
        <app-literary-map 
          *ngIf="currentView === 'map'"
          (placeSelected)="showPlaceDetail($event)">
        </app-literary-map>
        
        <app-place-detail 
          *ngIf="currentView === 'detail'"
          [place]="selectedPlace"
          (close)="showMap()"
          (backToMap)="showMap()">
        </app-place-detail>
      </main>

      <!-- App Footer -->
      <footer class="app-footer" *ngIf="showFooter">
        <div class="footer-content">
          <p>
            Exploring real-world locations from classic literature.
            Data sourced from <a href="https://www.gutenberg.org" target="_blank">Project Gutenberg</a>.
          </p>
          <div class="footer-links">
            <a href="#" class="footer-link">Privacy</a>
            <a href="#" class="footer-link">Terms</a>
            <a href="https://github.com/yourusername/literary-places" target="_blank" class="footer-link">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .app-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 0;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      position: relative;
      z-index: 1001;
      transition: all 0.3s ease;
    }

    .app-header.hidden {
      transform: translateY(-100%);
      opacity: 0;
      pointer-events: none;
    }

    .header-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .app-title {
      font-size: 1.8em;
      margin: 0;
      cursor: pointer;
      font-family: 'Georgia', serif;
      font-weight: normal;
      text-decoration: none;
      color: white;
    }

    .app-title:hover {
      opacity: 0.9;
    }

    .main-nav {
      display: flex;
      gap: 25px;
      align-items: center;
    }

    .nav-btn, .main-nav a {
      color: white;
      text-decoration: none;
      font-weight: 500;
      padding: 8px 12px;
      border-radius: 4px;
      transition: background-color 0.2s;
      background: none;
      border: none;
      cursor: pointer;
      font-size: inherit;
    }

    .nav-btn:hover, .main-nav a:hover {
      background-color: rgba(255,255,255,0.2);
    }

    .nav-btn.active {
      background-color: rgba(255,255,255,0.3) !important;
    }

    .main-content {
      flex: 1;
      position: relative;
    }

    .app-footer {
      background: #2c3e50;
      color: #ecf0f1;
      padding: 20px 0;
      margin-top: auto;
    }

    .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 15px;
    }

    .footer-content p {
      margin: 0;
      font-size: 14px;
    }

    .footer-content a {
      color: #3498db;
      text-decoration: none;
    }

    .footer-content a:hover {
      text-decoration: underline;
    }

    .footer-links {
      display: flex;
      gap: 20px;
    }

    .footer-link {
      font-size: 14px;
      color: #bdc3c7;
    }

    .footer-link:hover {
      color: #ecf0f1;
    }

    @media (max-width: 768px) {
      .header-content {
        flex-direction: column;
        gap: 15px;
        text-align: center;
      }

      .footer-content {
        flex-direction: column;
        text-align: center;
      }
    }
  `]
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
