import { Directive, ElementRef, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { LightboxComponent, LightboxData } from './lightbox.component';

/**
 * Auf einen Container setzen: jedes Bild darin wird klickbar (Maus, Enter/Leertaste)
 * und öffnet eine Lightbox, in der man mit Pfeiltasten / Wischen durch alle Bilder blättern kann.
 */
@Directive({
  selector: '[appLightbox]',
  host: {
    '(click)': 'onClick($event)',
    '(keydown.enter)': 'onClick($event)',
    '(keydown.space)': 'onClick($event)',
  },
})
export class LightboxDirective {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly dialog = inject(MatDialog);

  ngAfterViewInit(): void {
    for (const img of this.images()) {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.classList.add('lightbox-thumb');
      if (!img.getAttribute('aria-label')) {
        img.setAttribute('aria-label', (img.alt || 'Bild') + ' – vergrößern');
      }
      img.loading = 'lazy';
    }
  }

  private images(): HTMLImageElement[] {
    return Array.from(this.host.nativeElement.querySelectorAll('img'));
  }

  onClick(event: Event): void {
    const target = event.target as HTMLElement | null;
    if (!(target instanceof HTMLImageElement)) return;
    event.preventDefault();
    const imgs = this.images();
    const data: LightboxData = {
      images: imgs.map(i => ({ src: i.currentSrc || i.src, alt: i.alt })),
      index: Math.max(0, imgs.indexOf(target)),
    };
    this.dialog.open(LightboxComponent, {
      data,
      panelClass: 'lightbox-panel',
      backdropClass: 'lightbox-backdrop',
      maxWidth: '96vw',
      maxHeight: '96vh',
      autoFocus: 'dialog',
      restoreFocus: true,
      ariaLabel: 'Bildansicht',
    });
  }
}
