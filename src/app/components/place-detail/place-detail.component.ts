import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LiteraryPlace, Quote } from '../../models/literary-place';

@Component({
  selector: 'app-place-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './place-detail.component.html',
  styleUrl: './place-detail.component.scss'
})
export class PlaceDetailComponent {
  @Input() place: LiteraryPlace | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() backToMap = new EventEmitter<void>();
  
  selectedQuote: Quote | null = null;

  onClose(): void {
    this.close.emit();
  }

  onBackToMap(): void {
    this.backToMap.emit();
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
