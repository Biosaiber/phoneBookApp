import { Component, Output, EventEmitter } from '@angular/core';
import { Contact } from '../../phone-book/phone-book';


@Component({
  selector: 'app-template-driven-contact-form',
  imports: [],
  templateUrl: './template-driven-contact-form.html',
  styleUrl: './template-driven-contact-form.css',
})
export class TemplateDrivenContactForm {
  @Output() newContact = new EventEmitter<Omit<Contact, "id">>();

  newContactModel: Omit<Contact, "id"> = {
    name: "",
    phoneNumber: "",
    favorite: false
  }

  createContact() {
    this.newContact.emit(this.newContactModel);
  }
}
