import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  NgZone,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { LanguageService } from './core/language.service';
import { SiteHeader } from './components/site-header/site-header';
import { InkLayer } from './components/ink-layer/ink-layer';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Work } from './sections/work/work';
import { Skills } from './sections/skills/skills';
import { Contact } from './sections/contact/contact';
import { SiteFooter } from './components/site-footer/site-footer';

@Component({
  selector: 'app-root',
  imports: [SiteHeader, InkLayer, Hero, About, Work, Skills, Contact, SiteFooter],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements AfterViewInit {
  protected readonly i18n = inject(LanguageService);

  /** 0 → 1 reading progress, drawn as a hairline at the very top. */
  protected readonly progress = signal(0);

  /** Chapter shown by the story rail. */
  protected readonly activeChapter = signal(0);

  protected readonly chapters = computed(() => this.i18n.content().nav);

  /**
   * The red thread rests as a line at each chapter and coils into a small enso
   * while travelling to the next one.
   */
  protected readonly threadMorph = computed(() => {
    const last = Math.max(1, this.chapters().length - 1);
    const focus = this.progress() * last;
    const distanceToChapter = Math.abs(focus - Math.round(focus));
    const t = clamp((distanceToChapter - 0.02) / 0.32, 0, 1);
    return t * t * (3 - 2 * t);
  });

  /** Two slow turns of the small enso along the whole journey. */
  protected readonly threadSpin = computed(() => this.progress() * 720);

  private readonly journeyRef = viewChild<ElementRef<HTMLElement>>('journey');
  private readonly viewportRef = viewChild<ElementRef<HTMLElement>>('viewport');
  private readonly trackRef = viewChild<ElementRef<HTMLElement>>('track');
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  private panels: HTMLElement[] = [];
  private distance = 0;
  private target = 0;
  private current = 0;
  private tilt = 16;
  private frame = 0;
  private horizontal = false;
  private motionQuery?: MediaQueryList;
  private touchStart: { x: number; y: number; axis: 'x' | 'y' | null } | null = null;

  ngAfterViewInit(): void {
    // jsdom (tests) has no matchMedia; the page simply stays vertical.
    if (typeof window.matchMedia !== 'function') {
      return;
    }

    this.motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    this.zone.runOutsideAngular(() => {
      this.syncMode();

      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.onResize, { passive: true });
      window.addEventListener('wheel', this.onWheel, { passive: false });
      window.addEventListener('touchstart', this.onTouchStart, { passive: true });
      window.addEventListener('touchmove', this.onTouchMove, { passive: false });
      window.addEventListener('touchend', this.onTouchEnd, { passive: true });
      window.addEventListener('touchcancel', this.onTouchEnd, { passive: true });
      window.addEventListener('focusin', this.onFocusIn);
      window.addEventListener('popstate', this.onPopState);
      window.addEventListener('keydown', this.onKeydown);
      this.motionQuery?.addEventListener('change', this.onMotionChange);
    });

    this.destroyRef.onDestroy(() => this.teardown());
  }

  /** Clicking any in-page anchor moves the horizontal journey to that chapter. */
  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    if (!this.horizontal || event.defaultPrevented || event.button !== 0) {
      return;
    }
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const origin = event.target;
    if (!(origin instanceof Element)) {
      return;
    }

    const link = origin.closest<HTMLAnchorElement>('a[href]');
    const href = link?.getAttribute('href');
    if (!link || !href || !href.startsWith('#') || href === '#') {
      return;
    }

    const target = document.getElementById(decodeURIComponent(href.slice(1)));
    if (!target) {
      return;
    }

    event.preventDefault();

    if (target.id === 'main') {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      return;
    }

    const panel = target.closest<HTMLElement>('.journey__panel');
    const index = panel ? this.panels.indexOf(panel) : -1;
    if (index < 0) {
      return;
    }

    this.scrollToIndex(index, true);
    if (window.location.hash !== href) {
      window.history.pushState(null, '', href);
    }
  }

  /** Jump to a chapter from the rail, a shortcut or a fallback vertical layout. */
  protected goToChapter(index: number): void {
    const chapter = this.chapters()[index];
    if (!chapter) {
      return;
    }

    if (!this.horizontal) {
      document.querySelector<HTMLElement>(chapter.href)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    this.scrollToIndex(index, true);
    if (window.location.hash !== chapter.href) {
      window.history.pushState(null, '', chapter.href);
    }
  }

  private syncMode(): void {
    const journey = this.journeyRef()?.nativeElement;
    const viewport = this.viewportRef()?.nativeElement;
    const track = this.trackRef()?.nativeElement;
    if (!journey || !viewport || !track) {
      return;
    }

    const panels = Array.from(track.children).filter(
      (child): child is HTMLElement =>
        child instanceof HTMLElement && child.classList.contains('journey__panel'),
    );

    const reduced = this.motionQuery?.matches ?? true;
    const canRun =
      !reduced && panels.length > 1 && window.innerWidth > 0 && panels[0].offsetWidth > 0;

    if (canRun === this.horizontal) {
      if (canRun) {
        this.measure();
      }
      return;
    }

    this.horizontal = canRun;
    this.panels = panels;
    const previousProgress = this.progress();
    journey.classList.toggle('is-horizontal', canRun);
    document.documentElement.classList.toggle('is-horizontal', canRun);

    if (canRun) {
      this.measure();
      window.scrollTo({ top: previousProgress * this.distance, behavior: 'instant' });
      this.current = this.target = previousProgress;
      this.apply();
      if (window.location.hash) {
        this.scrollToHash(window.location.hash, false);
      }
    } else {
      this.resetScenery();
    }
  }

  private measure(): void {
    const journey = this.journeyRef()?.nativeElement;
    if (!journey || this.panels.length < 2) {
      return;
    }

    const panelWidth = this.panels[0].offsetWidth || window.innerWidth;
    this.distance = Math.max(0, panelWidth * (this.panels.length - 1));
    this.tilt = window.innerWidth < 640 ? 10 : window.innerWidth < 1024 ? 13 : 17;

    journey.style.setProperty('--journey-viewport', `${window.innerHeight}px`);
    journey.style.setProperty('--journey-distance', `${this.distance}px`);
  }

  private scrollProgress(): number {
    if (this.distance <= 0) {
      return 0;
    }
    return clamp(window.scrollY / this.distance, 0, 1);
  }

  private scrollToIndex(index: number, smooth: boolean): void {
    if (!this.horizontal || this.panels.length < 2) {
      return;
    }
    const top = (index / (this.panels.length - 1)) * this.distance;
    window.scrollTo({
      top,
      behavior: smooth ? 'smooth' : 'instant',
    });
  }

  private scrollToHash(hash: string, smooth: boolean): void {
    const id = decodeURIComponent(hash.replace(/^#/, ''));
    if (!id) {
      return;
    }
    if (id === 'main') {
      return;
    }
    const target = document.getElementById(id);
    const panel = target?.closest<HTMLElement>('.journey__panel');
    const index = panel ? this.panels.indexOf(panel) : -1;
    if (index >= 0) {
      this.scrollToIndex(index, smooth);
    }
  }

  private apply(): void {
    const track = this.trackRef()?.nativeElement;
    if (!track || !this.horizontal) {
      return;
    }

    const x = this.current * this.distance;
    track.style.transform = `translate3d(${-x}px, 0, 0)`;

    const last = this.panels.length - 1;
    const focus = this.current * last;

    this.panels.forEach((panel, index) => {
      const offset = index - focus;
      const abs = Math.abs(offset);
      const visible = clamp(abs, 0, 2.4);
      const sceneFocus = clamp(1 - abs, 0, 1);

      panel.style.setProperty(
        '--scene-ry',
        `${clamp(offset * this.tilt, -this.tilt * 1.6, this.tilt * 1.6)}deg`,
      );
      panel.style.setProperty('--scene-tz', `${-Math.min(abs, 2.4) * 150}px`);
      panel.style.setProperty('--scene-scale', `${1 - Math.min(abs, 1) * 0.055}`);
      panel.style.setProperty('--scene-opacity', `${clamp(1 - visible * 0.58, 0.08, 1)}`);
      panel.style.setProperty('--scene-focus', `${sceneFocus}`);
    });

    this.progress.set(this.current);
    this.activeChapter.set(Math.round(this.target * last));
  }

  private resetScenery(): void {
    const journey = this.journeyRef()?.nativeElement;
    const track = this.trackRef()?.nativeElement;
    if (journey) {
      journey.style.removeProperty('--journey-viewport');
      journey.style.removeProperty('--journey-distance');
    }
    if (track) {
      track.style.removeProperty('transform');
    }
    for (const panel of this.panels) {
      for (const name of [
        '--scene-ry',
        '--scene-tz',
        '--scene-scale',
        '--scene-opacity',
        '--scene-focus',
      ]) {
        panel.style.removeProperty(name);
      }
    }
    this.progress.set(0);
    this.activeChapter.set(0);
    this.updateVerticalProgress();
  }

  private updateVerticalProgress(): void {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    this.progress.set(max > 0 ? clamp(window.scrollY / max, 0, 1) : 0);
  }

  private schedule(): void {
    if (this.frame) {
      return;
    }
    this.frame = requestAnimationFrame(this.tick);
  }

  private readonly tick = (): void => {
    this.frame = 0;
    if (!this.horizontal) {
      return;
    }

    const diff = this.target - this.current;
    if (Math.abs(diff) > 0.0004) {
      this.current += diff * 0.16;
      this.apply();
      this.schedule();
      return;
    }

    if (this.current !== this.target) {
      this.current = this.target;
      this.apply();
    }
  };

  private readonly onScroll = (): void => {
    if (!this.horizontal) {
      this.updateVerticalProgress();
      return;
    }
    this.target = this.scrollProgress();
    this.schedule();
  };

  private readonly onResize = (): void => {
    if (!this.horizontal) {
      this.syncMode();
      this.updateVerticalProgress();
      return;
    }
    this.measure();
    this.target = this.scrollProgress();
    this.current = this.target;
    this.apply();
  };

  private readonly onMotionChange = (): void => {
    this.syncMode();
  };

  private readonly onPopState = (): void => {
    if (!this.horizontal) {
      return;
    }
    if (window.location.hash) {
      this.scrollToHash(window.location.hash, true);
    } else {
      this.scrollToIndex(0, true);
    }
  };

  /** ← / →, PageUp / PageDown and Home / End move between chapters from the keyboard. */
  private readonly onKeydown = (event: KeyboardEvent): void => {
    if (!this.horizontal || event.defaultPrevented) {
      return;
    }
    if (event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }

    const origin = event.target;
    if (
      origin instanceof Element &&
      origin.closest('[role="tablist"], input, textarea, select, [contenteditable="true"]')
    ) {
      return;
    }

    const last = this.chapters().length - 1;
    const active = this.activeChapter();
    let next: number | null = null;

    switch (event.key) {
      case 'ArrowRight':
      case 'PageDown':
        next = Math.min(last, active + 1);
        break;
      case 'ArrowLeft':
      case 'PageUp':
        next = Math.max(0, active - 1);
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = last;
        break;
    }

    if (next === null) {
      return;
    }

    event.preventDefault();
    this.goToChapter(next);
  };

  /** Keyboard focus moving into another chapter brings that chapter into view. */
  private readonly onFocusIn = (event: FocusEvent): void => {
    if (!this.horizontal) {
      return;
    }
    const origin = event.target;
    if (!(origin instanceof Element)) {
      return;
    }
    const panel = origin.closest<HTMLElement>('.journey__panel');
    const index = panel ? this.panels.indexOf(panel) : -1;
    if (index < 0) {
      return;
    }
    const focus = this.current * (this.panels.length - 1);
    if (Math.abs(focus - index) > 0.5) {
      this.scrollToIndex(index, true);
    }
  };

  /** A horizontal trackpad / Shift + wheel gesture drives the same journey. */
  private readonly onWheel = (event: WheelEvent): void => {
    if (!this.horizontal || document.body.style.overflow === 'hidden') {
      return;
    }

    const sideways = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    if (!sideways && !event.shiftKey) {
      return;
    }

    let delta = sideways ? event.deltaX : event.deltaY;
    if (delta === 0) {
      return;
    }
    if (event.deltaMode === 1) {
      delta *= 16;
    } else if (event.deltaMode === 2) {
      delta *= window.innerHeight;
    }

    event.preventDefault();
    window.scrollBy(0, delta);
  };

  private readonly onTouchStart = (event: TouchEvent): void => {
    if (!this.horizontal || event.touches.length !== 1) {
      this.touchStart = null;
      return;
    }
    const touch = event.touches[0];
    this.touchStart = { x: touch.clientX, y: touch.clientY, axis: null };
  };

  /** A horizontal swipe also advances the journey; vertical swipes keep their native scroll. */
  private readonly onTouchMove = (event: TouchEvent): void => {
    if (!this.horizontal || !this.touchStart || event.touches.length !== 1) {
      return;
    }
    if (document.body.style.overflow === 'hidden') {
      return;
    }

    const touch = event.touches[0];
    const dx = this.touchStart.x - touch.clientX;
    const dy = this.touchStart.y - touch.clientY;

    if (!this.touchStart.axis) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 10) {
        return;
      }
      this.touchStart.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    }

    if (this.touchStart.axis !== 'x') {
      return;
    }

    event.preventDefault();
    window.scrollBy(0, dx);
    this.touchStart.x = touch.clientX;
    this.touchStart.y = touch.clientY;
  };

  private readonly onTouchEnd = (): void => {
    this.touchStart = null;
  };

  private teardown(): void {
    if (this.frame) {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
    }
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('touchstart', this.onTouchStart);
    window.removeEventListener('touchmove', this.onTouchMove);
    window.removeEventListener('touchend', this.onTouchEnd);
    window.removeEventListener('touchcancel', this.onTouchEnd);
    window.removeEventListener('focusin', this.onFocusIn);
    window.removeEventListener('popstate', this.onPopState);
    window.removeEventListener('keydown', this.onKeydown);
    this.motionQuery?.removeEventListener('change', this.onMotionChange);
    document.documentElement.classList.remove('is-horizontal');
    this.journeyRef()?.nativeElement.classList.remove('is-horizontal');
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
