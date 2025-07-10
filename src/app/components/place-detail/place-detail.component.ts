import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { LiteraryPlace, Quote } from '../../models/literary-place';
import { LiteraryPlacesService } from '../../services/literary-places.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-place-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './place-detail.component.html',
  styleUrl: './place-detail.component.scss'
})
export class PlaceDetailComponent implements OnInit, OnDestroy {
  place: LiteraryPlace | null = null;
  loading = true;
  error: string | null = null;
  selectedQuote: Quote | null = null;
  private subscription = new Subscription();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private literaryPlacesService: LiteraryPlacesService
  ) {}

  ngOnInit(): void {
    const sub = this.route.paramMap.subscribe(params => {
      const placeId = params.get('id');
      if (placeId) {
        this.loadPlace(placeId);
      }
    });
    this.subscription.add(sub);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  private loadPlace(placeId: string): void {
    this.loading = true;
    this.error = null;
    
    const sub = this.literaryPlacesService.getPlaceById(placeId).subscribe({
      next: (place) => {
        if (place) {
          this.place = place;
        } else {
          this.error = 'Place not found';
        }
        this.loading = false;
      },
      error: (err: any) => {
        this.error = 'Failed to load place details';
        this.loading = false;
        console.error('Error loading place:', err);
      }
    });
    
    this.subscription.add(sub);
  }

  onClose(): void {
    this.router.navigate(['/map']);
  }

  onBackToMap(): void {
    this.router.navigate(['/map']);
  }

  onEditPlace(): void {
    if (this.place?.db_key) {
      this.router.navigate(['/place/edit', this.place.db_key]);
    }
  }

  selectQuote(quote: Quote): void {
    this.selectedQuote = quote;
  }

  clearSelectedQuote(): void {
    this.selectedQuote = null;
  }

  getLocationDisplay(): string {
    if (!this.place) return '';
    
    const parts = [];
    if (this.place.city) parts.push(this.place.city);
    if (this.place.state) parts.push(this.place.state);
    if (this.place.region) parts.push(this.place.region);
    if (this.place.country) parts.push(this.place.country);
    
    return parts.length > 0 ? parts.join(', ') : 'Location not specified';
  }

  truncateText(text: string, maxLength: number = 200): string {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  }
}
