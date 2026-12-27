import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  inject,
} from '@angular/core';
import { BRUSH_STROKES, BrushStroke } from './strokes.path';

interface Mark {
  /** Which generated stroke to paint. */
  shape: number;
  /** Horizontal position, % of the page width. */
  x: number;
  /** Vertical position, % of the document height. */
  y: number;
  /** Size multiplier over the stroke's own canvas. */
  scale: number;
  /** Parallax factor: 0 = fixed, 0.3 = lags far behind. */
  depth: number;
  /** Resting rotation, in degrees. */
  rotation: number;
  /** 1 or -1: mirroring adds variety without more paths. */
  flip: number;
}

/** A mark once it knows which path it paints. */
interface PaintedMark extends Mark {
  stroke: BrushStroke;
}

/**
 * 筆 — loose brush marks behind the page.
 *
 * Not decoration for its own sake: the marks give the paper something to sit on,
 * at low opacity, and move at different depths so scrolling has a sense of space.
 */
@Component({
  selector: 'app-ink-layer',
  templateUrl: './ink-layer.html',
  styleUrl: './ink-layer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InkLayer implements OnInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly marks: readonly PaintedMark[] = [
    { shape: 0, x: -4, y: 3, scale: 1.15, depth: 0.2, rotation: -8, flip: 1 },
    { shape: 2, x: 88, y: 14, scale: 1.25, depth: 0.12, rotation: 14, flip: -1 },
    { shape: 1, x: -8, y: 26, scale: 0.85, depth: 0.28, rotation: 6, flip: 1 },
    { shape: 2, x: -6, y: 42, scale: 1.4, depth: 0.24, rotation: -4, flip: 1 },
    { shape: 0, x: 86, y: 38, scale: 1.2, depth: 0.1, rotation: 18, flip: -1 },
    { shape: 1, x: 90, y: 62, scale: 0.9, depth: 0.3, rotation: -10, flip: -1 },
    { shape: 2, x: -10, y: 66, scale: 1.1, depth: 0.16, rotation: 8, flip: 1 },
    { shape: 0, x: 84, y: 84, scale: 0.8, depth: 0.22, rotation: -14, flip: 1 },
    { shape: 1, x: -2, y: 92, scale: 0.7, depth: 0.26, rotation: 12, flip: -1 },
  ].map((mark) => ({ ...mark, stroke: BRUSH_STROKES[mark.shape] }));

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

  /** One scroll value for the whole layer; each mark multiplies its own depth. */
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
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    this.host.nativeElement.style.setProperty('--journey-progress', String(progress));
  }
}
