import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-gotische-h25-s',
  templateUrl: './gotische-h25-s.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class GotischeH25SComponent {
  readonly showDialog = true;
}
