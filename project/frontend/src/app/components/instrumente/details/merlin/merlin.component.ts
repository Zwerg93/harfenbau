import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-merlin',
  templateUrl: './merlin.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class MerlinComponent {
  readonly showDialog = true;
}
