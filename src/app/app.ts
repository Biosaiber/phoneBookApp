import { Component } from '@angular/core';
import { PhoneBookComponent } from './phone-book/phone-book';

@Component({
  selector: 'app-root',
  imports: [PhoneBookComponent],
  templateUrl: './app.html',
})
export class App {
  title = 'phone-book';
}
