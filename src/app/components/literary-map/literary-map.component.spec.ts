import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LiteraryMapComponent } from './literary-map.component';

describe('LiteraryMapComponent', () => {
  let component: LiteraryMapComponent;
  let fixture: ComponentFixture<LiteraryMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiteraryMapComponent]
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
