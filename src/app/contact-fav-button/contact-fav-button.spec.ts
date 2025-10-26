import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactFavButton } from './contact-fav-button';

describe('ContactFavButton', () => {
  let component: ContactFavButton;
  let fixture: ComponentFixture<ContactFavButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactFavButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactFavButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
