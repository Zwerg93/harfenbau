import { Component } from '@angular/core';
import { NavComponent } from './components/nav/nav.component';

@Component({
  selector: 'app-root',
  template: '<app-nav />',
  imports: [NavComponent],
})
export class AppComponent {}
