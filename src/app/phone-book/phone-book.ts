import { DatePipe } from "@angular/common";
import { Component } from "@angular/core";
import { PhoneBookContactComponent } from "../phone-book-contact/phone-book-contact";
import { FavoriteCountPipe } from "../favorite-count-pipe"


export interface Contact {
  id: string,
  name: string,
  phoneNumber: string
  favorite: boolean
}
@Component({
  selector: "phone-book",
  templateUrl: "./phone-book.html",
  imports: [DatePipe, PhoneBookContactComponent, FavoriteCountPipe],
  styleUrl: "./phone-book.css"
})
export class PhoneBookComponent {

  contacts: Contact[] = [
    {
      id: "1",
      name: "jack Blackthorne",
      phoneNumber: "1234567890",
      favorite: false 

    },
    {
      id: "2",
      name: "cody john",
      phoneNumber: "4320984726",
      favorite: false
    },
    {
      id: "3",
      name: "Jerry Spring",
      phoneNumber: "6846541234",
      favorite: true
    },
    {
      id: "4",
      name: "Jack Rooney",
      phoneNumber: "8796548511",
      favorite: false
    },
    {
      id: "5",
      name: "WIll Down",
      phoneNumber: "9871115566",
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
}