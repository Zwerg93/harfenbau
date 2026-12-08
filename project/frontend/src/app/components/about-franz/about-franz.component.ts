import { Component } from '@angular/core';
import { LightboxDirective } from '../../lightbox/lightbox.directive';

@Component({
    selector: 'app-about-franz',
    templateUrl: './about-franz.component.html',
    hostDirectives: [LightboxDirective],
    styleUrls: ['./about-franz.component.scss'],
})
export class AboutFranzComponent {

}
