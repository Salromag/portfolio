import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { LanguageService } from './core/language.service';
import { ThemeService } from './core/theme.service';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('renders the hero heading with the profile name', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const heading = (fixture.nativeElement as HTMLElement).querySelector('h1');
    expect(heading?.textContent).toContain('Salva Romero');
  });

  it('lays out the five chapters inside the journey track', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const panels = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.journey__track > .journey__panel'),
    );

    expect(panels.length).toBe(5);
    expect(panels.map((panel) => panel.querySelector('section')?.id || panel.id)).toEqual([
      'inicio',
      'sobre-mi',
      'trabajos',
      'herramientas',
      'contacto',
    ]);
  });

  it('renders the morphing progress thread', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const thread = (fixture.nativeElement as HTMLElement).querySelector('.ink-thread');
    expect(thread?.querySelector('.ink-thread__line')).toBeTruthy();
    expect(thread?.querySelector('.ink-thread__marker')).toBeTruthy();
  });

  it('switches the whole page when the language changes', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    TestBed.inject(LanguageService).set('en');
    await fixture.whenStable();

    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe('Salva Romero — Frontend developer');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Selected work');
  });

  it('switches to Valencian and tags the document as ca-valencia', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    TestBed.inject(LanguageService).set('ca');
    await fixture.whenStable();

    expect(document.documentElement.lang).toBe('ca-valencia');
    expect(document.title).toBe('Salva Romero — Desenvolupador frontend');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Treballs seleccionats');
  });

  it('applies the chosen theme to the document element', async () => {
    // index.html is not part of the test DOM, so provide the meta tag the service updates.
    const meta = document.createElement('meta');
    meta.setAttribute('name', 'theme-color');
    document.head.append(meta);

    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const theme = TestBed.inject(ThemeService);
    theme.set('dark');
    await fixture.whenStable();

    expect(document.documentElement.dataset['theme']).toBe('dark');
    expect(meta.getAttribute('content')).toBe('#131110');

    theme.set('light');
    await fixture.whenStable();

    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(meta.getAttribute('content')).toBe('#f3efe6');

    meta.remove();
  });
});
