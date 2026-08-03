# Angular Forms - Phone Book Project

## 🇬🇧 English

In this project I extend my Phone Book application with two Angular form types:

- Template-Driven Forms
- Reactive Forms

The main goal was not only make working forms, but also understand how both approaches works.

During this project I learned:

- child to parent communication with `@Output()` and `EventEmitter`
- how `emit()` and `$event` works
- using `Omit<Contact, "id">`
- form validation
- custom error messages
- resetting form after successful submit
- switching between Template and Reactive forms using parent component

Personally I like **Reactive Forms** much more. Everything is in TypeScript and it feels much more clean and organized. I also like writing validation conditions in HTML because it is easy to read and customize. For me Reactive Forms gives much more control over the whole form and I will probably use this approach in my future projects.

---

## 🇸🇰 Slovensky

V tejto časti projektu som rozšíril Phone Book aplikáciu o dva typy Angular formulárov:

- Template-Driven Forms
- Reactive Forms

Cieľom nebolo iba vytvoriť formulár, ale hlavne pochopiť filozofiu oboch prístupov. Najprv som implementoval Template-Driven Form, kde Angular drží stav formulára pomocou `ngModel` a `NgForm`. Neskôr som vytvoril Reactive Form, kde je celý formulár definovaný v TypeScripte pomocou `FormGroup`, `FormControl` a neskôr aj `FormBuilder`.

Počas projektu som sa naučil:

- komunikáciu Child → Parent pomocou `@Output()` a `EventEmitter`
- ako funguje `emit()` a čo predstavuje `$event`
- používanie `Omit<Contact, "id">`
- vytváranie validácií
- zobrazovanie vlastných error hlášok
- resetovanie formulára po úspešnom odoslaní
- prepínanie medzi Template a Reactive formulárom pomocou parent komponentu

Najviac sa mi nakoniec zapáčili **Reactive Forms**. Prídu mi oveľa prehľadnejšie, pretože všetka logika formulára je na jednom mieste v TypeScripte. Veľmi sa mi páči aj možnosť jednoducho pridávať validácie a podmienky pre zobrazovanie chýb priamo v HTML. Celkovo mám pocit, že Reactive Forms dávajú programátorovi väčšiu kontrolu nad celým formulárom.

---

