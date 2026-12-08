import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-angelica',
  templateUrl: './angelica.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class AngelicaComponent {
  readonly showDialog = true;
}
