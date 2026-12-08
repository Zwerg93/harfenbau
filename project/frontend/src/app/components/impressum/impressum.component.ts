import { Component, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-impressum',
  templateUrl: './impressum.component.html',
  styleUrls: ['./impressum.component.scss'],
})
export class ImpressumComponent {
  constructor() {
    // Seitentitel kommt aus der Route (app.routes.ts)
    inject(Meta).updateTag({
      name: 'description',
      content: 'Impressum von Harfenbau Reschenhofer, Handenberg 25, A-5144 Handenberg.',
    });
  }
}
