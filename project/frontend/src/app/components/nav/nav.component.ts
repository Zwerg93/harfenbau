import { Component, inject, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BreakpointObserver } from '@angular/cdk/layout';
import { map } from 'rxjs/operators';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

interface NavItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss'],
  imports: [MatSidenavContainer, MatSidenav, MatSidenavContent, RouterLink, RouterLinkActive, RouterOutlet],
})
export class NavComponent {
  private readonly breakpointObserver = inject(BreakpointObserver);
  private readonly drawer = viewChild.required<MatSidenav>('drawer');

  /** Unter 992px wird das Menü zum ausklappbaren Drawer. */
  readonly isHandset = toSignal(
    this.breakpointObserver.observe('(max-width: 991.98px)').pipe(map(r => r.matches)),
    { initialValue: false },
  );

  readonly year = new Date().getFullYear();

  readonly items: NavItem[] = [
    { label: 'Home', path: '/home' },
    { label: 'Harfen aus Meisterhand', path: '/harfen-aus-meisterhand' },
    { label: 'Franz Reschenhofer', path: '/franz-reschenhofer' },
    { label: 'Instrumente', path: '/instrumente' },
    { label: 'Windharfen', path: '/instrumente/details/windharfen' },
    { label: 'Galerie', path: '/galerie' },
    { label: 'Harfenlehrer', path: '/harfenlehrer' },
    { label: 'Ausstellungen', path: '/ausstellungen' },
    { label: 'Seminare', path: '/seminare' },
    { label: 'Kontakt', path: '/kontakt' },
    { label: 'Impressum', path: '/impressum' },
  ];

  /** Am Handy das Menü nach einem Klick automatisch schließen. */
  closeOnHandset(): void {
    if (this.isHandset()) this.drawer().close();
  }

  toggle(): void {
    this.drawer().toggle();
  }
}
