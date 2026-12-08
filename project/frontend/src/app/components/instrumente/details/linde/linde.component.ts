import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../../../lightbox/lightbox.directive';

@Component({
  selector: 'app-linde',
  templateUrl: './linde.component.html',
  imports: [RouterLink, LightboxDirective],
})
export class LindeComponent {
  readonly showDialog = true;
}
