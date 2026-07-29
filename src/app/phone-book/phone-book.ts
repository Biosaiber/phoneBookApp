import { DatePipe } from "@angular/common";
import { Component } from "@angular/core";
import { PhoneBookContactComponent } from "../phone-book-contact/phone-book-contact";
import { FavoriteCountPipe } from "../favorite-count-pipe"
import { TemplateDrivenContactForm } from "../contact-form/template-driven-contact-form/template-driven-contact-form";


export interface Contact {
  id: string,
  name: string,
  phoneNumber: string,
  email: string,
  favorite: boolean
}
@Component({
  selector: "phone-book",
  templateUrl: "./phone-book.html",
  imports: [DatePipe, PhoneBookContactComponent, FavoriteCountPipe, TemplateDrivenContactForm],
  styleUrl: "./phone-book.css"
})
export class PhoneBookComponent {

  contacts: Contact[] = [
    {
      id: "1",
      name: "Jack Blackthorne",
      phoneNumber: "1234567890",
      email: "blackthirne.jack@gmail.com",
      favorite: false

    },
    {
      id: "2",
      name: "Cody John",
      phoneNumber: "4320984726",
      email: "codyjohn77@hotmail.com",
      favorite: false
    },
    {
      id: "3",
      name: "Jerry Spring",
      phoneNumber: "6846541234",
      email: "jerry.spring@cloud.com",
      favorite: true
    },
    {
      id: "4",
      name: "Jack Rooney",
      phoneNumber: "8796548511",
      email: "jack.rooney@protonmail.com",
      favorite: false
    },
    {
      id: "5",
      name: "WIll Down",
      phoneNumber: "9871115566",
      email: "down878787@atlas.com",
      favorite: true
    }
  ]
  date = new Date()
  favoriteShade = "#D1FFFB"

  onFavoriteShadeChange($event: Event) {
    // handle `favoriteShade` change
    const target = $event.target as HTMLInputElement
    this.favoriteShade = target.value
  }

  addContact(contact: Omit<Contact, "id">) {
    const newContact: Contact = {
      id: crypto.randomUUID(),
      ...contact
    };

    this.contacts.push(newContact);
  }
}