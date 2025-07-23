import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { LiteraryPlace } from '../../models/literary-place';
import { LiteraryPlacesService } from '../../services/literary-places.service';

@Component({
  selector: 'app-place-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './place-form.component.html',
  styleUrl: './place-form.component.scss'
})
export class PlaceFormComponent implements OnInit {
  placeForm: FormGroup;
  isEditMode = false;
  placeId: string | null = null;
  loading = false;
  error: string | null = null;

  locationTypes = ['address', 'landmark', 'city', 'natural_feature'] as const;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private literaryPlacesService: LiteraryPlacesService
  ) {
    this.placeForm = this.createForm();
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.placeId = params.get('id');
      this.isEditMode = !!this.placeId;
      
      if (this.isEditMode && this.placeId) {
        this.loadPlace(this.placeId);
      }
    });
  }

  private createForm(): FormGroup {
    return this.fb.group({
      location_name: ['', [Validators.required, Validators.minLength(2)]],
      location_type: ['landmark', Validators.required],
      city: [''],
      state: [''],
      region: [''],
      country: ['', Validators.required],
      primary_coordinates: this.fb.group({
        lat: [null, [Validators.required, Validators.min(-90), Validators.max(90)]],
        lng: [null, [Validators.required, Validators.min(-180), Validators.max(180)]]
      }),
      work_info: this.fb.group({
        title: ['', Validators.required],
        author: ['', Validators.required],
        year_published: [null, [Validators.required, Validators.min(1000), Validators.max(new Date().getFullYear())]],
        gutenberg_url: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]]
      }),
      quotes: this.fb.array([])
    });
  }

  get quotes(): FormArray {
    return this.placeForm.get('quotes') as FormArray;
  }

  addQuote(): void {
    const quoteGroup = this.fb.group({
      text: ['', [Validators.required, Validators.minLength(10)]],
      quote_page_number: [null, [Validators.required, Validators.min(1)]],
      inferred_latitude: [null, [Validators.min(-90), Validators.max(90)]],
      inferred_longitude: [null, [Validators.min(-180), Validators.max(180)]]
    });
    
    this.quotes.push(quoteGroup);
  }

  removeQuote(index: number): void {
    this.quotes.removeAt(index);
  }

  private loadPlace(placeId: string): void {
    this.loading = true;
    this.literaryPlacesService.getPlaceById(placeId).subscribe({
      next: (place) => {
        if (place) {
          this.populateForm(place);
        } else {
          this.error = 'Place not found';
        }
        this.loading = false;
      },
      error: (err: any) => {
        this.error = 'Failed to load place for editing';
        this.loading = false;
        console.error('Error loading place:', err);
      }
    });
  }

  private populateForm(place: LiteraryPlace): void {
    this.placeForm.patchValue({
      location_name: place.location_name,
      location_type: place.location_type,
      city: place.city || '',
      state: place.state || '',
      region: place.region || '',
      country: place.country,
      primary_coordinates: place.primary_coordinates,
      work_info: place.work_info
    });

    // Clear existing quotes and add the ones from the place
    this.quotes.clear();
    place.quotes.forEach(quote => {
      const quoteGroup = this.fb.group({
        text: [quote.text, [Validators.required, Validators.minLength(10)]],
        quote_page_number: [quote.quote_page_number, [Validators.required, Validators.min(1)]],
        inferred_latitude: [quote.inferred_latitude, [Validators.min(-90), Validators.max(90)]],
        inferred_longitude: [quote.inferred_longitude, [Validators.min(-180), Validators.max(180)]]
      });
      this.quotes.push(quoteGroup);
    });
  }

  onSubmit(): void {
    if (this.placeForm.valid) {
      this.loading = true;
      const formValue = this.placeForm.value;
      
      const place: LiteraryPlace = {
        ...formValue,
        db_key: this.isEditMode ? this.placeId : undefined
      };

      const operation = this.isEditMode 
        ? this.literaryPlacesService.updatePlace(this.placeId!, place)
        : this.literaryPlacesService.createPlace(place);

      operation.subscribe({
        next: (result: LiteraryPlace) => {
          this.loading = false;
          this.router.navigate(['/map']);
        },
        error: (err: any) => {
          this.error = this.isEditMode ? 'Failed to update place' : 'Failed to create place';
          this.loading = false;
          console.error('Error saving place:', err);
        }
      });
    } else {
      this.markAllFieldsAsTouched();
    }
  }

  onCancel(): void {
    this.router.navigate(['/map']);
  }

  private markAllFieldsAsTouched(): void {
    Object.values(this.placeForm.controls).forEach(control => {
      if (control.invalid) {
        control.markAsTouched();
        control.updateValueAndValidity({ onlySelf: true });
      }
    });

    // Handle nested form groups and form arrays
    (this.placeForm.get('quotes') as FormArray).controls.forEach(quoteGroup => {
      Object.values((quoteGroup as FormGroup).controls).forEach(control => {
        if (control.invalid) {
          control.markAsTouched();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    });

    Object.values((this.placeForm.get('primary_coordinates') as FormGroup).controls).forEach(control => {
      if (control.invalid) {
        control.markAsTouched();
        control.updateValueAndValidity({ onlySelf: true });
      }
    });

    Object.values((this.placeForm.get('work_info') as FormGroup).controls).forEach(control => {
      if (control.invalid) {
        control.markAsTouched();
        control.updateValueAndValidity({ onlySelf: true });
      }
    });
  }

  getFieldError(fieldName: string): string | null {
    const field = this.placeForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) return `${fieldName} is required`;
      if (field.errors['minlength']) return `${fieldName} is too short`;
      if (field.errors['min']) return `${fieldName} value is too low`;
      if (field.errors['max']) return `${fieldName} value is too high`;
      if (field.errors['pattern']) return `${fieldName} format is invalid`;
    }
    return null;
  }
}
