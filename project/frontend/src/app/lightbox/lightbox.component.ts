import { Component, computed, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

export interface LightboxData {
  images: { src: string; alt: string }[];
  index: number;
}

@Component({
  selector: 'app-lightbox',
  templateUrl: './lightbox.component.html',
  styleUrls: ['./lightbox.component.scss'],
  host: {
    '(document:keydown.arrowLeft)': 'prev()',
    '(document:keydown.arrowRight)': 'next()',
    '(touchstart)': 'touchStart($event)',
    '(touchend)': 'touchEnd($event)',
  },
})
export class LightboxComponent {
  private readonly data = inject<LightboxData>(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<LightboxComponent>);
  private touchX = 0;

  readonly images = this.data.images;
  readonly index = signal(this.data.index);
  readonly current = computed(() => this.images[this.index()]);
  readonly hasMany = this.images.length > 1;

  prev(): void {
    this.index.update(i => (i - 1 + this.images.length) % this.images.length);
  }

  next(): void {
    this.index.update(i => (i + 1) % this.images.length);
  }

  close(): void {
    this.dialogRef.close();
  }

  touchStart(e: TouchEvent): void {
    this.touchX = e.changedTouches[0].clientX;
  }

  touchEnd(e: TouchEvent): void {
    const dx = e.changedTouches[0].clientX - this.touchX;
    if (Math.abs(dx) > 50) dx > 0 ? this.prev() : this.next();
  }
}
