import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { LiteraryMapComponent } from './literary-map.component';

describe('LiteraryMapComponent', () => {
  let component: LiteraryMapComponent;
  let fixture: ComponentFixture<LiteraryMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiteraryMapComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LiteraryMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
