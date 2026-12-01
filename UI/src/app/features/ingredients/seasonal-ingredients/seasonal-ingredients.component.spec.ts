import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeasonalIngredientsComponent } from './seasonal-ingredients.component';

describe('SeasonalIngredientsComponent', () => {
  let component: SeasonalIngredientsComponent;
  let fixture: ComponentFixture<SeasonalIngredientsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeasonalIngredientsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeasonalIngredientsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
