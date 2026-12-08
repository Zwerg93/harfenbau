import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-windharfen',
  templateUrl: './windharfen.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class WindharfenComponent2 {
  readonly showDialog = true;
}
