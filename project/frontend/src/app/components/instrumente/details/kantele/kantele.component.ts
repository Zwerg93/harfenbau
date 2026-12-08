import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-kantele',
  templateUrl: './kantele.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class KanteleComponent {
  readonly showDialog = true;
}
