import { Routes } from '@angular/router';

const SITE = 'Harfenbau Reschenhofer';
const t = (page: string) => `${page} | ${SITE}`;

/**
 * Alle Seiten werden lazy geladen (eigener Chunk pro Seite) -> schnellerer erster Seitenaufbau.
 * `title` setzt den Browser-Tab-Titel automatisch pro Route.
 */
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  {
    path: 'home',
    title: `${SITE} | Meisterwerkstatt für Harfen`,
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'harfen-aus-meisterhand',
    title: t('Harfen aus Meisterhand'),
    loadComponent: () => import('./components/harfen-aus-meisterhand/harfen-aus-meisterhand.component').then(m => m.HarfenAusMeisterhandComponent),
  },
  {
    path: 'franz-reschenhofer',
    title: t('Franz Reschenhofer'),
    loadComponent: () => import('./components/about-franz/about-franz.component').then(m => m.AboutFranzComponent),
  },
  // alter Link aus der Startseite -> nicht mehr ins Leere laufen lassen
  { path: 'about-franz', redirectTo: 'franz-reschenhofer' },
  {
    path: 'instrumente',
    title: t('Instrumente'),
    loadComponent: () => import('./components/instrumente/instrumente.component').then(m => m.InstrumenteComponent),
  },
  {
    path: 'windharfen',
    title: t('Windharfen'),
    loadComponent: () => import('./components/windharfen/windharfen.component').then(m => m.WindharfenComponent),
  },
  {
    path: 'galerie',
    title: t('Galerie'),
    loadComponent: () => import('./components/galerie/galerie.component').then(m => m.GalerieComponent),
  },
  {
    path: 'harfenlehrer',
    title: t('Harfenlehrer'),
    loadComponent: () => import('./components/harfenlehrer/harfenlehrer.component').then(m => m.HarfenlehrerComponent),
  },
  {
    path: 'ausstellungen',
    title: t('Ausstellungen'),
    loadComponent: () => import('./components/ausstellungen/ausstellungen.component').then(m => m.AusstellungenComponent),
  },
  {
    path: 'seminare',
    title: t('Seminare & Workshops'),
    loadComponent: () => import('./components/seminare/seminare.component').then(m => m.SeminareComponent),
  },
  {
    path: 'kontakt',
    title: t('Kontakt'),
    loadComponent: () => import('./components/kontakt/kontakt.component').then(m => m.KontaktComponent),
  },
  {
    path: 'impressum',
    title: t('Impressum'),
    loadComponent: () => import('./components/impressum/impressum.component').then(m => m.ImpressumComponent),
  },
  {
    path: 'instrumente/details',
    children: [
      { path: 'tribella', title: t('Harfe Tribella'), loadComponent: () => import('./components/instrumente/details/tribella/tribella.component').then(m => m.TribellaComponent) },
      { path: 'linde', title: t('Harfe Linde'), loadComponent: () => import('./components/instrumente/details/linde/linde.component').then(m => m.LindeComponent) },
      { path: 'troubadour-figueras', title: t('Harfe Troubadour Figueras'), loadComponent: () => import('./components/instrumente/details/troubadour-figueras/troubadour-figueras.component').then(m => m.TroubadourFiguerasComponent) },
      { path: 'arianna', title: t('Harfe Arianna'), loadComponent: () => import('./components/instrumente/details/arianna/arianna.component').then(m => m.AriannaComponent) },
      { path: 'gotisch-25', title: t('Gotische Harfe 25-saitig'), loadComponent: () => import('./components/instrumente/details/gotische-h25-s/gotische-h25-s.component').then(m => m.GotischeH25SComponent) },
      { path: 'gotisch-30', title: t('Gotische Harfe 30-saitig'), loadComponent: () => import('./components/instrumente/details/gotische-h30-s/gotische-h30-s.component').then(m => m.GotischeH30SComponent) },
      { path: 'gotisch-36', title: t('Gotische Harfe 36-saitig'), loadComponent: () => import('./components/instrumente/details/gotische-h36-s/gotische-h36-s.component').then(m => m.GotischeH36SComponent) },
      { path: 'mechteld', title: t('Harfe Mechteld'), loadComponent: () => import('./components/instrumente/details/mechteld/mechteld.component').then(m => m.MechteldComponent) },
      { path: 'Tara', title: t('Harfe Tara'), loadComponent: () => import('./components/instrumente/details/tara/tara.component').then(m => m.TaraComponent) },
      { path: 'Thrud', title: t('Harfe Thrud'), loadComponent: () => import('./components/instrumente/details/thrud/thrud.component').then(m => m.ThrudComponent) },
      { path: 'Merlin', title: t('Harfe Merlin'), loadComponent: () => import('./components/instrumente/details/merlin/merlin.component').then(m => m.MerlinComponent) },
      { path: 'larpa-doble-aragones', title: t('L’arpa doble Aragonés'), loadComponent: () => import('./components/instrumente/details/doble-aragones/doble-aragones.component').then(m => m.DobleAragonesComponent) },
      { path: 'angelica', title: t('Harfe Angelica'), loadComponent: () => import('./components/instrumente/details/angelica/angelica.component').then(m => m.AngelicaComponent) },
      { path: 'algebra', title: t('Harfe Algebra'), loadComponent: () => import('./components/instrumente/details/algebra/algebra.component').then(m => m.AlgebraComponent) },
      { path: 'irisch28', title: t('Irische Harfe 28-saitig'), loadComponent: () => import('./components/instrumente/details/irisch28/irisch28.component').then(m => m.Irisch28Component) },
      { path: 'keltisch', title: t('Keltische Harfe'), loadComponent: () => import('./components/instrumente/details/keltisch/keltisch.component').then(m => m.KeltischComponent) },
      { path: 'kantele', title: t('Kantele'), loadComponent: () => import('./components/instrumente/details/kantele/kantele.component').then(m => m.KanteleComponent) },
      { path: 'lyra', title: t('Lyra'), loadComponent: () => import('./components/instrumente/details/lyra/lyra.component').then(m => m.LyraComponent) },
      { path: 'windharfen', title: t('Windharfen'), loadComponent: () => import('./components/instrumente/details/windharfen/windharfen.component').then(m => m.WindharfenComponent2) },
    ],
  },
  { path: '**', redirectTo: 'home' },
];
