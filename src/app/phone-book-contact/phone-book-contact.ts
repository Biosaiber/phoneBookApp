import { Component, Input} from "@angular/core";
import { Contact } from "../phone-book/phone-book";
import { ContactFavButtonComponent } from "../contact-fav-button/contact-fav-button";
import { NgStyle, TitleCasePipe } from "@angular/common";
import { AppCopyDirective } from "../app-copy.directive";
import { PhoneNumberPipe } from "../phone-number-pipe";

@Component({
  selector: "phone-book-contact",
  templateUrl: "./phone-book-contact.html",
  styleUrl: "./phone-book-contact.css",
  imports: [ContactFavButtonComponent, NgStyle, AppCopyDirective, TitleCasePipe, PhoneNumberPipe]
})
export class PhoneBookContactComponent {
  @Input() favoriteShade: string = ''
  @Input() contact!: Contact
}