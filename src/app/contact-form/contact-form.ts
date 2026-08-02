import { Component, Output, EventEmitter } from '@angular/core';
import { Contact } from '../phone-book/phone-book';
import { FormsModule } from '@angular/forms';
import { ReactiveContactForm } from "./reactive-contact-form/reactive-contact-form";
import { TemplateDrivenContactForm } from './template-driven-contact-form/template-driven-contact-form';

@Component({
  selector: 'app-contact-form',
  imports: [FormsModule, ReactiveContactForm, TemplateDrivenContactForm],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css',
})
export class ContactForm {
    @Output() newContact = new EventEmitter<Omit<Contact, "id">>();
    formType: "reactive" | "template" = "template";
    forwardNewContact(contact: Omit<Contact, "id">) {
      this.newContact.emit(contact);
    }
}
