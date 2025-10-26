import { Component, Input, Output, EventEmitter } from "@angular/core";

@Component({
  selector: "contact-fav-button",
  templateUrl: "./contact-fav-button.html",
  styleUrl: "./contact-fav-button.css",
  host: {
    "(click)": "toggle()", 
  },
})
export class ContactFavButtonComponent {
  @Input() favorite: boolean = false;
  @Output() favoriteChange = new EventEmitter<boolean>();

  toggle() {
    this.favorite = !this.favorite;
    this.favoriteChange.emit(this.favorite);
  }
}