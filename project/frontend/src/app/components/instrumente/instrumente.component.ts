import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Instrument {
  title: string;
  path: string;
  img: string;
}

@Component({
  selector: 'app-instrumente',
  templateUrl: './instrumente.component.html',
  styleUrls: ['./instrumente.component.scss'],
  imports: [RouterLink],
})
export class InstrumenteComponent {
  readonly instrumente: Instrument[] = [
    { title: 'Harfe Tribella', path: 'details/tribella', img: 'assets/content/GHG_7795-1-e1643396109508-200x300.jpg' },
    { title: 'Harfe Linde', path: 'details/linde', img: 'assets/content/Harfenbau-Reschenhofer_2020__03-161x300.jpg' },
    { title: 'Harfe Troubadour Figueras', path: 'details/troubadour-figueras', img: 'assets/content/Troubadour-Figueras-Titelbild.png' },
    { title: 'Harfe Arianna', path: 'details/arianna', img: 'assets/content/harfen_vorlage_quer_.png' },
    { title: 'Die gotische Harfe – 25-Saitig', path: 'details/gotisch-25', img: 'assets/content/die-gotische-harfe-titel-1.png' },
    { title: 'Die gotische Harfe – 30-Saitig', path: 'details/gotisch-30', img: 'assets/content/die-gotische-harfe-–-30-saitig-titel.png' },
    { title: 'Die gotische Harfe – 36-Saitig', path: 'details/gotisch-36', img: 'assets/content/die-gotische-harfe-–-36-saitig_titelbild.png' },
    { title: 'Harfe Mechteld', path: 'details/mechteld', img: 'assets/content/mechteld_cover1.png' },
    { title: 'Tara', path: 'details/Tara', img: 'assets/content/tara_quer.jpg' },
    { title: 'Harfe Thrud', path: 'details/Thrud', img: 'assets/content/thrud-titel-neu.jpg' },
    { title: 'Harfe Merlin', path: 'details/Merlin', img: 'assets/content/merlin_01.jpg' },
    { title: 'L’arpa doble Aragonés', path: 'details/larpa-doble-aragones', img: 'assets/content/aragones_04_quer.jpg' },
    { title: 'Tripel-Harfe Angelica', path: 'details/angelica', img: 'assets/content/harfe-angelica-titel.png' },
    { title: 'Harfe Algebra', path: 'details/algebra', img: 'assets/content/algebra_titel.png' },
    { title: 'Irische Harfe 28-Saitig', path: 'details/irisch28', img: 'assets/content/irisch-28-saitig-titel.png' },
    { title: 'Die Keltische Harfe', path: 'details/keltisch', img: 'assets/content/keltisch_1.jpg' },
    { title: 'Die Kantele', path: 'details/kantele', img: 'assets/content/kantele-titel.png' },
    { title: 'Die Lyra', path: 'details/lyra', img: 'assets/content/lyra-titel.png' },
    { title: 'Windharfen & Klangskulpturen', path: 'details/windharfen', img: 'assets/content/windharfen_titel.jpg' },
  ];
}
