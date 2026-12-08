import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-tara',
  templateUrl: './tara.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class TaraComponent {
  readonly showDialog = true;
}
