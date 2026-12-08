import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-gotische-h30-s',
  templateUrl: './gotische-h30-s.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class GotischeH30SComponent {
  readonly showDialog = true;
}
