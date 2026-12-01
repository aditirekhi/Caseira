import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedIngredientCardComponent } from './shared-ingredient-card.component';

describe('SharedIngredientCardComponent', () => {
  let component: SharedIngredientCardComponent;
  let fixture: ComponentFixture<SharedIngredientCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedIngredientCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SharedIngredientCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
