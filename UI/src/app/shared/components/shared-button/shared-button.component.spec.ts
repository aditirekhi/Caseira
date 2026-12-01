import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedButtonComponent } from './shared-button.component';

describe('SharedButtonComponent', () => {
  let component: SharedButtonComponent;
  let fixture: ComponentFixture<SharedButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedButtonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SharedButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should apply buttonWidth to the added-to-cart control', () => {
    fixture.componentRef.setInput('addedToCartButton', true);
    fixture.componentRef.setInput('buttonWidth', '100%');
    fixture.detectChanges();

    const control = fixture.nativeElement.querySelector('.add-to-cart');
    expect(control.style.width).toBe('100%');
  });
});
