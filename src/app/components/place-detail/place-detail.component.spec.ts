import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { PlaceDetailComponent } from './place-detail.component';
import { LiteraryPlacesService } from '../../services/literary-places.service';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('PlaceDetailComponent', () => {
  let component: PlaceDetailComponent;
  let fixture: ComponentFixture<PlaceDetailComponent>;
  let mockLiteraryPlacesService: any;
  let mockRouter: any;
  let mockActivatedRoute: any;

  beforeEach(async () => {
    mockLiteraryPlacesService = jasmine.createSpyObj(['getPlaceById']);
    mockRouter = jasmine.createSpyObj(['navigate']);
    mockActivatedRoute = {
      paramMap: of({
        get: (key: string) => '123' // Provide a default mock 'id'
      })
    };

    // Mock the service to return a complete LiteraryPlace object
    const mockPlace: any = {
      db_key: '123',
      location_name: '221B Baker Street',
      location_type: 'address',
      city: 'London',
      country: 'United Kingdom',
      primary_coordinates: { lat: 51.52377, lng: -0.15854 },
      work_info: {
        title: 'A Study in Scarlet',
        author: 'Arthur Conan Doyle',
        year_published: 1887,
        gutenberg_url: 'https://www.gutenberg.org/ebooks/244'
      },
      quotes: [
        {
          text: 'I had called upon my friend, Mr. Sherlock Holmes, one day in the autumn of last year, and found him in deep conversation with a very stout, florid-faced, elderly gentleman with fiery red hair.',
          quote_page_number: 1
        }
      ]
    };
    mockLiteraryPlacesService.getPlaceById.and.returnValue(of(mockPlace));

    await TestBed.configureTestingModule({
      imports: [ 
        PlaceDetailComponent,
        NoopAnimationsModule
      ],
      providers: [
        { provide: LiteraryPlacesService, useValue: mockLiteraryPlacesService },
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockActivatedRoute }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlaceDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
