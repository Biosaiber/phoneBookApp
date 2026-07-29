import { Component, Output, EventEmitter } from '@angular/core';
import { Contact } from '../../phone-book/phone-book';
import { FormsModule, NgForm } from '@angular/forms';


@Component({
  selector: 'app-template-driven-contact-form',
  imports: [FormsModule],
  templateUrl: './template-driven-contact-form.html',
  styleUrl: './template-driven-contact-form.css',
})
export class TemplateDrivenContactForm {
  @Output() newContact = new EventEmitter<Omit<Contact, "id">>();

  newContactModel: Omit<Contact, "id"> = {
    name: "",
    phoneNumber: "",
    email: "",
    favorite: false
  }

  createContact(form: NgForm) {
    this.newContact.emit(this.newContactModel);
    form.reset();
  }
}
