import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhoneBookContactComponent } from './phone-book-contact';

describe('PhoneBookContact', () => {
  let component: PhoneBookContactComponent;
  let fixture: ComponentFixture<PhoneBookContactComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhoneBookContactComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhoneBookContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
