import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-keltisch',
  templateUrl: './keltisch.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class KeltischComponent {
  readonly showDialog = true;
}
