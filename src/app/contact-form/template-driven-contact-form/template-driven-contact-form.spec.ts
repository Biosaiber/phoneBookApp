import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemplateDrivenContactForm } from './template-driven-contact-form';

describe('TemplateDrivenContactForm', () => {
  let component: TemplateDrivenContactForm;
  let fixture: ComponentFixture<TemplateDrivenContactForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateDrivenContactForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemplateDrivenContactForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
