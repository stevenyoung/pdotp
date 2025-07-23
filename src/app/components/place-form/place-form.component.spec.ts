import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { PlaceFormComponent } from './place-form.component';
import { LiteraryPlacesService } from '../../services/literary-places.service';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('PlaceFormComponent', () => {
  let component: PlaceFormComponent;
  let fixture: ComponentFixture<PlaceFormComponent>;
  let mockLiteraryPlacesService: any;
  let mockRouter: any;
  let mockActivatedRoute: any;

  beforeEach(async () => {
    // Mock services
    mockLiteraryPlacesService = jasmine.createSpyObj(
        ['getPlaceById', 'createPlace', 'updatePlace']);
    mockRouter = jasmine.createSpyObj(['navigate']);
    mockActivatedRoute = {
      paramMap: of({
        get: (key: string) => null // Default to create mode, no 'id' param
      })
    };

    await TestBed.configureTestingModule({
      imports: [
        PlaceFormComponent,
        NoopAnimationsModule // Using NoopAnimationsModule to avoid animation-related issues in tests
      ],
      providers: [
        { provide: LiteraryPlacesService, useValue: mockLiteraryPlacesService },
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockActivatedRoute }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlaceFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
