import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-algebra',
  templateUrl: './algebra.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class AlgebraComponent {
  readonly showDialog = true;
}
