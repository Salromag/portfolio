import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';

interface Blossom {
  /** Posición horizontal, en % del ancho de la página. */
  x: number;
  /** Posición vertical, en % del alto total del documento. */
  y: number;
  /** Tamaño en px. */
  size: number;
  /** Factor de parallax: 0 = fijo, 0.3 = se queda muy atrás. */
  depth: number;
  /** Rotación de reposo, en grados. */
  rotation: number;
}

@Component({
  selector: 'app-sakura-layer',
  templateUrl: './sakura-layer.html',
  styleUrl: './sakura-layer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SakuraLayer implements OnInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Cinco pétalos con ángulos irregulares: una flor geométrica parece un clip-art. */
  protected readonly petals = [0, 71, 146, 214, 289];

  protected readonly blossoms: Blossom[] = [
    { x: 3, y: 2, size: 150, depth: 0.22, rotation: -14 },
    { x: 87, y: 10, size: 100, depth: 0.12, rotation: 18 },
    { x: 70, y: 23, size: 70, depth: 0.3, rotation: -8 },
    { x: 1, y: 37, size: 130, depth: 0.16, rotation: 26 },
    { x: 80, y: 51, size: 170, depth: 0.09, rotation: -22 },
    { x: 9, y: 65, size: 90, depth: 0.26, rotation: 12 },
    { x: 57, y: 78, size: 110, depth: 0.14, rotation: -6 },
    { x: 29, y: 89, size: 80, depth: 0.2, rotation: 20 },
  ];

  private frame = 0;

  ngOnInit(): void {
    // `matchMedia` is missing in some test environments and old browsers.
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduced) {
      return;
    }

    this.update();
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onScroll, { passive: true });
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    if (this.frame) {
      cancelAnimationFrame(this.frame);
    }
  }

  /** One scroll value for the whole layer; each blossom multiplies its own depth. */
  private readonly onScroll = (): void => {
    if (this.frame) {
      return;
    }
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.update();
    });
  };

  private update(): void {
    this.host.nativeElement.style.setProperty('--sy', String(window.scrollY));
  }
}
