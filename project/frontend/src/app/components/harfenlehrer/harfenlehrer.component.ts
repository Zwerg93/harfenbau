import { Component } from '@angular/core';
import { LightboxDirective } from '../../lightbox/lightbox.directive';

@Component({
    selector: 'app-harfenlehrer',
    templateUrl: './harfenlehrer.component.html',
    hostDirectives: [LightboxDirective],
    styleUrls: ['./harfenlehrer.component.scss'],
})
export class HarfenlehrerComponent {

}
