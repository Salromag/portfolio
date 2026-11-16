import { Injectable, computed, effect, signal } from '@angular/core';
import { CONTENT, Lang, PROFILE, PortfolioContent } from './content';

const STORAGE_KEY = 'salvador.portfolio.lang';

export interface LanguageOption {
  code: Lang;
  /** Short label for the header switcher. */
  short: string;
  /** Endonym, used for the screen-reader announcement. */
  name: string;
}

export const LANGUAGES: readonly LanguageOption[] = [
  { code: 'es', short: 'ES', name: 'Español' },
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'ca', short: 'VAL', name: 'Valencià' },
];

/**
 * Valencian is a variant of Catalan, so the document says so: `ca-valencia` is a
 * valid BCP 47 tag and degrades to plain `ca` where the variant is unknown.
 */
const HTML_LANG: Record<Lang, string> = {
  es: 'es',
  en: 'en',
  ca: 'ca-valencia',
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly _lang = signal<Lang>(detectInitialLang());

  /** Active language, read-only outside the service. */
  readonly lang = this._lang.asReadonly();

  /** The full dictionary for the active language. */
  readonly content = computed<PortfolioContent>(() => CONTENT[this._lang()]);

  /** Endonym of the active language, for the live region. */
  readonly languageName = computed(
    () => LANGUAGES.find((option) => option.code === this._lang())?.name ?? '',
  );

  readonly profile = PROFILE;

  constructor() {
    // Keep the document in sync: lang attribute, title and meta description.
    effect(() => {
      const lang = this._lang();
      const { meta } = CONTENT[lang];

      document.documentElement.lang = HTML_LANG[lang];
      document.title = meta.title;
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', meta.description);

      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Storage can be unavailable (private mode, blocked cookies): not critical.
      }
    });
  }

  set(lang: Lang): void {
    this._lang.set(lang);
  }

  is(lang: Lang): boolean {
    return this._lang() === lang;
  }
}

function isLang(value: string | null): value is Lang {
  return value === 'es' || value === 'en' || value === 'ca';
}

/** Stored preference first, then the brows(er) language, then Spanish. */
function detectInitialLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLang(stored)) {
      return stored;
    }
  } catch {
    // Ignore: fall through to navigator detection.
  }

  const preferred = (navigator.languages?.[0] ?? navigator.language ?? 'es').toLowerCase();

  if (preferred.startsWith('ca') || preferred.startsWith('val')) {
    return 'ca';
  }
  return preferred.startsWith('es') ? 'es' : 'en';
}
