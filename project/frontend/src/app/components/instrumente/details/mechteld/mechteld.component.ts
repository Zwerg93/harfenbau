import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-mechteld',
  templateUrl: './mechteld.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class MechteldComponent {
  readonly showDialog = true;
}
