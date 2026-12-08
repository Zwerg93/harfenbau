import {Component, OnInit} from '@angular/core';
import {Meta, Title} from "@angular/platform-browser";

@Component({
    selector: 'app-impressum',
    templateUrl: './impressum.component.html',
    styleUrls: ['./impressum.component.scss'],
})
export class ImpressumComponent implements OnInit {

  constructor(private titleService: Title, private metaService: Meta) { }

  ngOnInit(): void {
    this.titleService.setTitle('Impressum');
    this.metaService.updateTag({ name: 'description', content: 'Impressum und rechtliche Angaben zu Marcel Pouget Designs.' });
    // Verhindert, dass das Impressum in den Suchergebnissen zu dominant wird (noindex ist oft bei Impressum gewünscht, hier aber index gelassen für Erreichbarkeit)
    this.metaService.updateTag({ name: 'robots', content: 'index, follow' });
  }

}
