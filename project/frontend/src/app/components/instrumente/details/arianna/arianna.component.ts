import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-arianna',
  templateUrl: './arianna.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class AriannaComponent {
  readonly showDialog = true;
}
