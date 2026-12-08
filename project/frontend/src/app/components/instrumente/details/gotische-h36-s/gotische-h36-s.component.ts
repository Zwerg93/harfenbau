import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-gotische-h36-s',
  templateUrl: './gotische-h36-s.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class GotischeH36SComponent {
  readonly showDialog = true;
}
