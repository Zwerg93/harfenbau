import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  constructor(private titleService: Title, private metaService: Meta) { }

  ngOnInit(): void {
    // SEO: Titel der Seite setzen
    this.titleService.setTitle('Harfenbau Reschenhofer | Meisterwerkstatt für Harfen');

    // SEO: Meta-Tags für Suchmaschinen setzen
    this.metaService.updateTag({
      name: 'description',
      content: 'Willkommen bei Harfenbau Reschenhofer. Entdecken Sie handgefertigte Unikate aus der Meisterwerkstatt: Historische Harfen, Keltische Harfen und individuelle Anfertigungen.'
    });

    this.metaService.updateTag({
      name: 'keywords',
      content: 'Harfenbau, Harfe, Franz Reschenhofer, Meisterwerkstatt, Historische Harfen, Keltische Harfe, Instrumentenbau'
    });
  }
}
