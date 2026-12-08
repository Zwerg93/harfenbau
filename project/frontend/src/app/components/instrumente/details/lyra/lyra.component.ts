import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-lyra',
  templateUrl: './lyra.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class LyraComponent {
  readonly showDialog = true;
}
