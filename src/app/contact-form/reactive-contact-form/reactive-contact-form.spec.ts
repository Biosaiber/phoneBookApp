import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReactiveContactForm } from './reactive-contact-form';

describe('ReactiveContactForm', () => {
  let component: ReactiveContactForm;
  let fixture: ComponentFixture<ReactiveContactForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveContactForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReactiveContactForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
