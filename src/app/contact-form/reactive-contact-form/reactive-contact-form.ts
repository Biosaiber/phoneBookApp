import { Component, Output, EventEmitter, inject } from '@angular/core';
import { ReactiveFormsModule, Validators, FormBuilder } from '@angular/forms';
import { Contact } from '../../phone-book/phone-book';

@Component({
  selector: 'app-reactive-contact-form',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-contact-form.html',
  styleUrl: './reactive-contact-form.css',
})
export class ReactiveContactForm {
  @Output() newContact = new EventEmitter<Omit<Contact, "id">>();
  private formBuilder = inject(FormBuilder);

  contactForm = this.formBuilder.nonNullable.group({
    name: ["", [Validators.required, Validators.minLength(2)]],
    phoneNumber: ["", [Validators.required, Validators.pattern(/^\d{10}$/)]],
    email: ["", [Validators.required, Validators.email]],
    favorite: [false]
  })

  createContact() {
    if (!this.contactForm.valid) return;
    this.newContact.emit(this.contactForm.getRawValue());
    this.contactForm.reset({
      name: "",
      phoneNumber: "",
      email: "",
      favorite: false
    });

  }
}