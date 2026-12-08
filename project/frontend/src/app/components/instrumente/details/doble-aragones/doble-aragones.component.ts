import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-doble-aragones',
  templateUrl: './doble-aragones.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class DobleAragonesComponent {
  readonly showDialog = true;
}
