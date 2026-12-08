import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-tribella',
  templateUrl: './tribella.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class TribellaComponent {
  readonly showDialog = true;
}
