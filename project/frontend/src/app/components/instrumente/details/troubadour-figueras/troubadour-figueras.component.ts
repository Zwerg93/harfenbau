import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-troubadour-figueras',
  templateUrl: './troubadour-figueras.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class TroubadourFiguerasComponent {
  readonly showDialog = true;
}
