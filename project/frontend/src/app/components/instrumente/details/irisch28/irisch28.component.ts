import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-irisch28',
  templateUrl: './irisch28.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class Irisch28Component {
  readonly showDialog = true;
}
