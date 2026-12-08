import { Component } from '@angular/core';
import { LightboxDirective } from '../../lightbox/lightbox.directive';

@Component({
    selector: 'app-galerie',
    templateUrl: './galerie.component.html',
    hostDirectives: [LightboxDirective],
    styleUrls: ['./galerie.component.scss'],
})
export class GalerieComponent {

}
