// app.component.ts - Angular 7/8 compatible
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
  // NO imports array, NO standalone, NO signal
})
export class AppComponent {
  title = 'people-angular'; // Use regular property, not signal
}