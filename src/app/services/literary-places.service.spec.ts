import { TestBed } from '@angular/core/testing';

import { LiteraryPlacesService } from './literary-places.service';

describe('LiteraryPlacesService', () => {
  let service: LiteraryPlacesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LiteraryPlacesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
