import { TestBed } from '@angular/core/testing';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { LiteraryPlacesService } from './literary-places.service';

describe('LiteraryPlacesService', () => {
  let service: LiteraryPlacesService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(LiteraryPlacesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
