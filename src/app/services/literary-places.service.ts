// src/app/services/literary-places.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay } from 'rxjs';
import { LiteraryDataset, LiteraryPlace } from '../models/literary-place';

@Injectable({
  providedIn: 'root'
})
export class LiteraryPlacesService {
  private dataCache$: Observable<LiteraryDataset>;

  constructor(private http: HttpClient) {
    this.dataCache$ = this.http.get<LiteraryDataset>('/assets/literary_locations_jun2025.json')
      .pipe(shareReplay(1));
  }

  getAllPlaces(): Observable<LiteraryPlace[]> {
    return this.dataCache$.pipe(
      map(dataset => this.flattenPlaces(dataset))
    );
  }

  getPlaceById(id: string): Observable<LiteraryPlace | undefined> {
    return this.getAllPlaces().pipe(
      map(places => places.find(place => place.db_key === id))
    );
  }

  getPlacesByWork(workTitle: string): Observable<LiteraryPlace[]> {
    return this.getAllPlaces().pipe(
      map(places => places.filter(place =>
        place.work_info?.title === workTitle
      ))
    );
  }

  getWorks(): Observable<string[]> {
    return this.dataCache$.pipe(
      map(dataset => dataset.works.map(work => work.title))
    );
  }

  searchPlaces(query: string): Observable<LiteraryPlace[]> {
    const searchTerm = query.toLowerCase();
    return this.getAllPlaces().pipe(
      map(places => places.filter(place =>
        place.location_name.toLowerCase().includes(searchTerm) ||
        place.work_info?.title.toLowerCase().includes(searchTerm) ||
        place.work_info?.author.toLowerCase().includes(searchTerm) ||
        place.country.toLowerCase().includes(searchTerm)
      ))
    );
  }

  private flattenPlaces(dataset: LiteraryDataset): LiteraryPlace[] {
    const places: LiteraryPlace[] = [];

    dataset.works.forEach(work => {
      work.locations.forEach((location, index) => {
        const place: LiteraryPlace = {
          ...location,
          work_info: {
            title: work.title,
            author: work.author,
            year_published: work.year_published,
            gutenberg_url: work.gutenberg_url
          },
          primary_coordinates: location.quotes.length > 0 ? {
            lat: location.quotes[0].inferred_latitude,
            lng: location.quotes[0].inferred_longitude
          } : undefined,
          db_key: this.generatePlaceId(work.title, location.location_name, index)
        };
        places.push(place);
      });
    });

    return places;
  }

  createPlace(place: LiteraryPlace): Observable<LiteraryPlace> {
    // In a real application, this would make an HTTP POST request to the backend
    // For now, we'll simulate success and return the place with a generated ID
    const newPlace = {
      ...place,
      db_key: this.generatePlaceId(
        place.work_info?.title || 'unknown',
        place.location_name,
        Date.now()
      )
    };
    
    console.log('Creating place:', newPlace);
    return new Observable(observer => {
      setTimeout(() => {
        observer.next(newPlace);
        observer.complete();
      }, 1000);
    });
  }

  updatePlace(id: string, place: LiteraryPlace): Observable<LiteraryPlace> {
    // In a real application, this would make an HTTP PUT request to the backend
    // For now, we'll simulate success and return the updated place
    const updatedPlace = {
      ...place,
      db_key: id
    };
    
    console.log('Updating place:', updatedPlace);
    return new Observable(observer => {
      setTimeout(() => {
        observer.next(updatedPlace);
        observer.complete();
      }, 1000);
    });
  }

  deletePlace(id: string): Observable<void> {
    // In a real application, this would make an HTTP DELETE request to the backend
    // For now, we'll simulate success
    console.log('Deleting place:', id);
    return new Observable(observer => {
      setTimeout(() => {
        observer.next();
        observer.complete();
      }, 1000);
    });
  }

  private generatePlaceId(workTitle: string, locationName: string, index: number): string {
    // Create URL-safe ID
    const workSlug = workTitle.toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');

    const locationSlug = locationName.toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');

    return `${workSlug}-${locationSlug}-${index}`;
  }
}
