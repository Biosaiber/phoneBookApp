import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhoneBookContact } from './phone-book-contact';

describe('PhoneBookContact', () => {
  let component: PhoneBookContact;
  let fixture: ComponentFixture<PhoneBookContact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhoneBookContact]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhoneBookContact);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
