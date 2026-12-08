import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-thrud',
  templateUrl: './thrud.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class ThrudComponent {
  readonly showDialog = true;
}
