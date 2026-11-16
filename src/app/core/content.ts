/**
 * 内容 — Single source of truth for every string on the site.
 *
 * Edit `PROFILE` and the two dictionaries in `CONTENT` and the whole page follows.
 * The Japanese text is decorative (kanji / kana accents), not translated content.
 */

export type Lang = 'es' | 'en' | 'ca';

export interface NavItem {
  /** Visible label in the active language. */
  label: string;
  /** In-page anchor. */
  href: string;
  /** Single kanji accent shown above the label. */
  kanji: string;
}

export interface Project {
  index: string;
  kanji: string;
  name: string;
  /** Year for open-source work; omit it and set `site` for client sites. */
  year?: string;
  /** Domain shown instead of the year, e.g. `reformasbenlloch.es`. */
  site?: string;
  role: string;
  summary: string;
  tags: string[];
  href: string;
}

export interface WorkGroup {
  id: string;
  kanji: string;
  label: string;
  note: string;
  projects: Project[];
}

export interface SkillGroup {
  kanji: string;
  title: string;
  items: string[];
}

export interface Fact {
  label: string;
  value: string;
}

export interface PortfolioContent {
  meta: { title: string; description: string };
  /** Where the studio is, spelled the way each language spells it. */
  place: string;
  nav: NavItem[];
  ui: {
    navLabel: string;
    language: string;
    menu: string;
    close: string;
    skipToContent: string;
    themeDark: string;
    themeLight: string;
    workTabs: string;
  };
  hero: {
    kicker: string;
    nameKana: string;
    tagline: string;
    lead: string;
    ctaWork: string;
    ctaContact: string;
    scroll: string;
    est: string;
  };
  about: {
    label: string;
    kanji: string;
    vertical: string;
    title: string;
    paragraphs: string[];
    factsLabel: string;
    facts: Fact[];
  };
  work: {
    label: string;
    kanji: string;
    vertical: string;
    title: string;
    note: string;
    groups: WorkGroup[];
  };
  skills: {
    label: string;
    kanji: string;
    vertical: string;
    title: string;
    note: string;
    groups: SkillGroup[];
  };
  contact: {
    label: string;
    kanji: string;
    vertical: string;
    title: string;
    lead: string;
    mailLabel: string;
    socialsLabel: string;
    note: string;
  };
  footer: {
    note: string;
    rights: string;
    toTop: string;
  };
}

export const PROFILE = {
  name: 'Salva Romero',
  email: 'salromagu@gmail.com',
  socials: [
    { label: 'GitHub', handle: '@Salromag', href: 'https://github.com/Salromag' },
    {
      label: 'LinkedIn',
      handle: 'in/salva-romero-aguilar',
      href: 'https://www.linkedin.com/in/salva-romero-aguilar/',
    },
    { label: 'npm', handle: '~salromagu', href: 'https://www.npmjs.com/~salromagu' },
    { label: 'Email', handle: 'salromagu@gmail.com', href: 'mailto:salromagu@gmail.com' },
  ],
};

export const CONTENT: Record<Lang, PortfolioContent> = {
  es: {
    meta: {
      title: 'Salva Romero — Desarrollador frontend',
      description:
        'Salva Romero, desarrollador frontend con diez años de experiencia en Angular, formularios dinámicos y librerías open source publicadas en npm.',
    },
    place: 'Valencia, ES',
    nav: [
      { label: 'Inicio', href: '#inicio', kanji: '序' },
      { label: 'Sobre mí', href: '#sobre-mi', kanji: '私' },
      { label: 'Trabajos', href: '#trabajos', kanji: '作' },
      { label: 'Herramientas', href: '#herramientas', kanji: '具' },
      { label: 'Contacto', href: '#contacto', kanji: '信' },
    ],
    ui: {
      navLabel: 'Navegación principal',
      language: 'Idioma',
      menu: 'Abrir menú',
      close: 'Cerrar menú',
      skipToContent: 'Saltar al contenido',
      themeDark: 'Activar tema oscuro',
      themeLight: 'Activar tema claro',
      workTabs: 'Categorías de trabajos',
    },
    hero: {
      kicker: 'Desarrollador frontend — Valencia, ES',
      nameKana: 'サルバ・ロメロ',
      tagline: 'Interfaces que respiran.',
      lead: 'Diez años construyendo producto digital con criterio: menos ruido, más intención. Trabajo entre Figma y el navegador cuidando tipografía, accesibilidad y rendimiento, y mantengo varias librerías de Angular publicadas en npm.',
      ctaWork: 'Ver trabajos',
      ctaContact: 'Hablemos',
      scroll: 'Desliza',
      est: 'Desde 2015',
    },
    about: {
      label: 'Sobre mí',
      kanji: '私',
      vertical: 'について',
      title: 'Menos ruido, más intención.',
      paragraphs: [
        'Soy Salva Romero, desarrollador frontend con diez años de experiencia. Empecé haciendo webs a mano, sin librerías, y sigo con la misma idea: que el contenido se lea claro y sin ruido.',
        'Hoy trabajo sobre todo con Angular, diseño de arquitectura web microfrontends y aplicaciones monolíticas, sistemas de diseño y accesibilidad, Me gusta estar al día, aunque con criterio. Y cuando diseño y código comparten mesa, es cuando mejor trabajo.',
        'Y fuera del código, me pierden las motos y el diseño japonés.',
      ],
      factsLabel: 'Datos rápidos',
      facts: [
        { label: 'Base', value: 'Valencia, ES' },
        { label: 'Experiencia', value: '10 años' },
        { label: 'Enfoque', value: 'Angular · Librerías' },
        { label: 'Estado', value: 'Abierto a proyectos' },
      ],
    },
    work: {
      label: 'Trabajos',
      kanji: '仕事',
      vertical: 'せいか',
      title: 'Trabajos seleccionados',
      note: 'Librerías que otros equipos instalan con npm y webs que hoy sostienen negocios reales. Código que puedes leer, demos que puedes probar y sitios que puedes visitar.',
      groups: [
        {
          id: 'open-source',
          kanji: '源',
          label: 'Open source',
          note: 'Librerías y herramientas con el código abierto: dos paquetes en npm y dos utilidades de navegador con demo en GitHub Pages.',
          projects: [
            {
              index: '01',
              kanji: '型',
              name: 'ngx-mat-form',
              year: '2025',
              role: 'Librería Angular · Open source',
              summary:
                'Formularios dinámicos para Angular: describes el formulario con un esquema JSON y la librería genera los campos de Angular Material con su apariencia y sus validaciones, sin escribir plantillas a mano.',
              tags: ['Angular', 'Angular Material', 'Reactive Forms', 'npm'],
              href: 'https://github.com/Salromag/ngx-mat-form',
            },
            {
              index: '02',
              kanji: '報',
              name: 'ngx-alertifying',
              year: '2023',
              role: 'Librería Angular · Open source',
              summary:
                'Librería de alertas y notificaciones para aplicaciones Angular, con estilos propios y compatibilidad con Material y Bootstrap. Publicada en npm y mantenida con versionado semántico.',
              tags: ['Angular', 'TypeScript', 'Material', 'npm'],
              href: 'https://github.com/Salromag/ngx-alertifying',
            },
            {
              index: '03',
              kanji: '察',
              name: 'hover-inspector',
              year: '2025',
              role: 'Herramienta de navegador · Open source',
              summary:
                'Overlay que se inyecta en cualquier página para inspeccionar en detalle el elemento bajo el cursor y copiar sus estilos al portapapeles, sin abrir las DevTools.',
              tags: ['JavaScript', 'DOM', 'CSS', 'DevTools'],
              href: 'https://github.com/Salromag/hover-inspector',
            },
            {
              index: '04',
              kanji: '色',
              name: 'palette-inspector',
              year: '2025',
              role: 'Herramienta de navegador · Open source',
              summary:
                'Extrae la paleta de colores de la página que estés viendo: agrupa los colores realmente usados y los deja listos para copiar en tu diseño o en tus variables CSS.',
              tags: ['JavaScript', 'CSS', 'Color', 'GitHub Pages'],
              href: 'https://github.com/Salromag/palette-inspector',
            },
          ],
        },
        {
          id: 'clientes',
          kanji: '客',
          label: 'Clientes',
          note: 'Webs a medida para negocios: diseño, desarrollo y publicación, de principio a fin.',
          projects: [
            {
              index: '01',
              kanji: '家',
              name: 'Reformas Benlloch',
              site: 'reformasbenlloch.es',
              role: 'Web corporativa · Reformas integrales',
              summary:
                'Web para una empresa de reformas integrales en Llíria (Valencia): servicios de cocina y baño, trabajos realizados y una forma directa de pedir presupuesto. Tono cercano y lectura cómoda en el móvil.',
              tags: ['Angular', 'Diseño web', 'Responsive'],
              href: 'https://reformasbenlloch.es/',
            },
          ],
        },
      ],
    },
    skills: {
      label: 'Herramientas',
      kanji: '道具',
      vertical: 'どうぐ',
      title: 'Con qué trabajo',
      note: 'Un oficio, cuatro cajones. Lo que uso a diario y lo que defiendo en cada entrega.',
      groups: [
        {
          kanji: '言語',
          title: 'Lenguajes',
          items: ['TypeScript', 'JavaScript (ES2023)', 'HTML', 'SCSS'],
        },
        {
          kanji: '枠組',
          title: 'Frameworks y librerías',
          items: ['Angular', 'Angular Material', 'RxJS', 'Signals'],
        },
        {
          kanji: '道具',
          title: 'Herramientas',
          items: ['Git', 'npm', 'Vite', 'Storybook', 'Playwright', 'Figma'],
        },
        {
          kanji: '作法',
          title: 'Buenas prácticas',
          items: ['Accesibilidad WCAG AA', 'Core Web Vitals', 'Versionado semántico', 'Testing'],
        },
      ],
    },
    contact: {
      label: 'Contacto',
      kanji: '連絡',
      vertical: 'れんらく',
      title: 'Hablemos.',
      lead: '¿Tienes un proyecto, una idea a medio dibujar o una duda sobre alguna de mis librerías? Escríbeme: leo todo.',
      mailLabel: 'Escríbeme a',
      socialsLabel: 'Encuéntrame en',
      note: 'Respondo en 24–48 h. Sin formalidades.',
    },
    footer: {
      note: 'Hecho con espacio negativo, en Valencia.',
      rights: 'Todos los derechos reservados.',
      toTop: 'Volver arriba',
    },
  },

  en: {
    meta: {
      title: 'Salva Romero — Frontend developer',
      description:
        'Salva Romero, a frontend developer with ten years of experience in Angular, dynamic forms and open-source libraries published on npm.',
    },
    place: 'Valencia, Spain',
    nav: [
      { label: 'Home', href: '#inicio', kanji: '序' },
      { label: 'About', href: '#sobre-mi', kanji: '私' },
      { label: 'Work', href: '#trabajos', kanji: '作' },
      { label: 'Tools', href: '#herramientas', kanji: '具' },
      { label: 'Contact', href: '#contacto', kanji: '信' },
    ],
    ui: {
      navLabel: 'Main navigation',
      language: 'Language',
      menu: 'Open menu',
      close: 'Close menu',
      skipToContent: 'Skip to content',
      themeDark: 'Switch to dark theme',
      themeLight: 'Switch to light theme',
      workTabs: 'Work categories',
    },
    hero: {
      kicker: 'Frontend developer',
      nameKana: 'サルバ・ロメロ',
      tagline: 'Interfaces that breathe.',
      lead: 'Ten years building digital product with intent: less noise, more purpose. I work between Figma and the browser caring about typography, accessibility and performance — and I maintain a handful of Angular libraries published on npm.',
      ctaWork: 'See the work',
      ctaContact: "Let's talk",
      scroll: 'Scroll',
      est: 'Since 2015',
    },
    about: {
      label: 'About',
      kanji: '私',
      vertical: 'について',
      title: 'Less noise, more intent.',
      paragraphs: [
        'I’m Salva Romero, a frontend developer with ten years of experience. I started out building websites by hand, without libraries, and I still hold on to the same idea: content should read clearly and without noise.',
        'Today I mainly work with Angular, web architecture design for microfrontends and monolithic applications, design systems, and accessibility. I like staying up to date, but with judgement. And when design and code share the same table, that’s when I do my best work.',
        'And outside of code, motorcycles and Japanese design are my weakness.',
      ],
      factsLabel: 'Quick facts',
      facts: [
        { label: 'Based in', value: 'Valencia, ES' },
        { label: 'Experience', value: '10 years' },
        { label: 'Focus', value: 'Angular · Libraries' },
        { label: 'Status', value: 'Open to work' },
      ],
    },
    work: {
      label: 'Work',
      kanji: '仕事',
      vertical: 'せいか',
      title: 'Selected work',
      note: 'Libraries other teams install from npm and websites that keep real businesses running. Code you can read, demos you can try and sites you can visit.',
      groups: [
        {
          id: 'open-source',
          kanji: '源',
          label: 'Open source',
          note: 'Libraries and tools with the source open: two packages on npm and two browser utilities with a live demo on GitHub Pages.',
          projects: [
            {
              index: '01',
              kanji: '型',
              name: 'ngx-mat-form',
              year: '2025',
              role: 'Angular library · Open source',
              summary:
                'Dynamic forms for Angular: describe the form with a JSON schema and the library renders the Angular Material fields, appearance and validations for you — no templates by hand.',
              tags: ['Angular', 'Angular Material', 'Reactive Forms', 'npm'],
              href: 'https://github.com/Salromag/ngx-mat-form',
            },
            {
              index: '02',
              kanji: '報',
              name: 'ngx-alertifying',
              year: '2023',
              role: 'Angular library · Open source',
              summary:
                'Alert and notification library for Angular applications, with its own styles and Material and Bootstrap compatibility. Published on npm and maintained with semantic versioning.',
              tags: ['Angular', 'TypeScript', 'Material', 'npm'],
              href: 'https://github.com/Salromag/ngx-alertifying',
            },
            {
              index: '03',
              kanji: '察',
              name: 'hover-inspector',
              year: '2025',
              role: 'Browser tool · Open source',
              summary:
                'An overlay injected into any page that inspects the element under the cursor in detail and copies its styles to the clipboard — without opening DevTools.',
              tags: ['JavaScript', 'DOM', 'CSS', 'DevTools'],
              href: 'https://github.com/Salromag/hover-inspector',
            },
            {
              index: '04',
              kanji: '色',
              name: 'palette-inspector',
              year: '2025',
              role: 'Browser tool · Open source',
              summary:
                'Extracts the colour palette of the page you are looking at: groups the colours actually in use and leaves them ready to paste into your design or your CSS variables.',
              tags: ['JavaScript', 'CSS', 'Color', 'GitHub Pages'],
              href: 'https://github.com/Salromag/palette-inspector',
            },
          ],
        },
        {
          id: 'clientes',
          kanji: '客',
          label: 'Clients',
          note: 'Bespoke sites for businesses: design, build and launch, end to end.',
          projects: [
            {
              index: '01',
              kanji: '家',
              name: 'Reformas Benlloch',
              site: 'reformasbenlloch.es',
              role: 'Corporate site · Full home renovations',
              summary:
                'Website for a full-renovation company in Llíria, Valencia: kitchen and bathroom services, finished work and a direct way to request a quote. Warm tone and comfortable reading on mobile.',
              tags: ['Angular', 'Web design', 'Responsive'],
              href: 'https://reformasbenlloch.es/',
            },
          ],
        },
      ],
    },
    skills: {
      label: 'Tools',
      kanji: '道具',
      vertical: 'どうぐ',
      title: 'What I work with',
      note: 'One craft, four drawers. What I use daily and what I stand behind on every delivery.',
      groups: [
        {
          kanji: '言語',
          title: 'Languages',
          items: ['TypeScript', 'JavaScript (ES2023)', 'HTML', 'SCSS'],
        },
        {
          kanji: '枠組',
          title: 'Frameworks & libraries',
          items: ['Angular', 'Angular Material', 'RxJS', 'Signals'],
        },
        {
          kanji: '道具',
          title: 'Tooling',
          items: ['Git', 'npm', 'Vite', 'Storybook', 'Playwright', 'Figma'],
        },
        {
          kanji: '作法',
          title: 'Craft',
          items: ['WCAG AA accessibility', 'Core Web Vitals', 'Semantic versioning', 'Testing'],
        },
      ],
    },
    contact: {
      label: 'Contact',
      kanji: '連絡',
      vertical: 'れんらく',
      title: "Let's talk.",
      lead: 'Got a project, a half-drawn idea, or a question about one of my libraries? Write to me — I read everything.',
      mailLabel: 'Email me at',
      socialsLabel: 'Find me on',
      note: 'I reply within 24–48 h. No formalities needed.',
    },
    footer: {
      note: 'Made with negative space, in Valencia.',
      rights: 'All rights reserved.',
      toTop: 'Back to top',
    },
  },

  ca: {
    meta: {
      title: 'Salva Romero — Desenvolupador frontend',
      description:
        'Salva Romero, desenvolupador frontend amb deu anys d’experiència en Angular, formularis dinàmics i llibreries open source publicades en npm.',
    },
    place: 'València, ES',
    nav: [
      { label: 'Inici', href: '#inicio', kanji: '序' },
      { label: 'Sobre mi', href: '#sobre-mi', kanji: '私' },
      { label: 'Treballs', href: '#trabajos', kanji: '作' },
      { label: 'Ferramentes', href: '#herramientas', kanji: '具' },
      { label: 'Contacte', href: '#contacto', kanji: '信' },
    ],
    ui: {
      navLabel: 'Navegació principal',
      language: 'Idioma',
      menu: 'Obrir menú',
      close: 'Tancar menú',
      skipToContent: 'Saltar al contingut',
      themeDark: 'Activar tema fosc',
      themeLight: 'Activar tema clar',
      workTabs: 'Categories de treballs',
    },
    hero: {
      kicker: 'Desenvolupador frontend — València, ES',
      nameKana: 'サルバ・ロメロ',
      tagline: 'Interfícies que respiren.',
      lead:
        'Deu anys construint producte digital amb criteri: menys soroll, més intenció. Treballe entre Figma i el navegador cuidant tipografia, accessibilitat i rendiment, i mantinc diverses llibreries d’Angular publicades en npm.',
      ctaWork: 'Vore treballs',
      ctaContact: 'Parlem',
      scroll: 'Llisca',
      est: 'Des de 2015',
    },
    about: {
      label: 'Sobre mi',
      kanji: '私',
      vertical: 'について',
      title: 'Menys soroll, més intenció.',
      paragraphs: [
        'Sóc Salva Romero, desenvolupador frontend amb deu anys d’experiència. Vaig començar maquetant llocs a mà i he acabat construint aplicacions Angular, sistemes de disseny i llibreries que altres equips instal·len des de npm.',
        'M’especialitze en Angular i en disseny de components: APIs que no necessiten manual, formularis que es generen a partir d’un esquema i paquets que es publiquen amb versionat semàntic.',
        'Treballe bé on disseny i codi comparteixen taula: revise, documente i deixe el projecte millor de com el vaig trobar.',
      ],
      factsLabel: 'Dades ràpides',
      facts: [
        { label: 'Base', value: 'València, ES' },
        { label: 'Experiència', value: '10 anys' },
        { label: 'Enfocament', value: 'Angular · Llibreries' },
        { label: 'Estat', value: 'Obert a projectes' },
      ],
    },
    work: {
      label: 'Treballs',
      kanji: '仕事',
      vertical: 'せいか',
      title: 'Treballs seleccionats',
      note: 'Llibreries que altres equips instal·len amb npm i webs que hui sostenen negocis reals. Codi que pots llegir, demos que pots provar i llocs que pots visitar.',
      groups: [
        {
          id: 'open-source',
          kanji: '源',
          label: 'Open source',
          note: 'Llibreries i ferramentes amb el codi obert: dos paquets en npm i dos utilitats de navegador amb demo en GitHub Pages.',
          projects: [
            {
              index: '01',
              kanji: '型',
              name: 'ngx-mat-form',
              year: '2025',
              role: 'Llibreria Angular · Open source',
              summary:
                'Formularis dinàmics per a Angular: descrius el formulari amb un esquema JSON i la llibreria genera els camps d’Angular Material amb la seua aparença i les seues validacions, sense escriure plantilles a mà.',
              tags: ['Angular', 'Angular Material', 'Reactive Forms', 'npm'],
              href: 'https://github.com/Salromag/ngx-mat-form',
            },
            {
              index: '02',
              kanji: '報',
              name: 'ngx-alertifying',
              year: '2023',
              role: 'Llibreria Angular · Open source',
              summary:
                'Llibreria d’alertes i notificacions per a aplicacions Angular, amb estils propis i compatibilitat amb Material i Bootstrap. Publicada en npm i mantinguda amb versionat semàntic.',
              tags: ['Angular', 'TypeScript', 'Material', 'npm'],
              href: 'https://github.com/Salromag/ngx-alertifying',
            },
            {
              index: '03',
              kanji: '察',
              name: 'hover-inspector',
              year: '2025',
              role: 'Ferramenta de navegador · Open source',
              summary:
                'Overlay que s’injecta en qualsevol pàgina per a inspeccionar amb detall l’element davall el cursor i copiar-ne els estils al porta-retalls, sense obrir les DevTools.',
              tags: ['JavaScript', 'DOM', 'CSS', 'DevTools'],
              href: 'https://github.com/Salromag/hover-inspector',
            },
            {
              index: '04',
              kanji: '色',
              name: 'palette-inspector',
              year: '2025',
              role: 'Ferramenta de navegador · Open source',
              summary:
                'Extrau la paleta de colors de la pàgina que estàs veient: agrupa els colors realment usats i els deixa llestos per a copiar-los en el teu disseny o en les teues variables CSS.',
              tags: ['JavaScript', 'CSS', 'Color', 'GitHub Pages'],
              href: 'https://github.com/Salromag/palette-inspector',
            },
          ],
        },
        {
          id: 'clientes',
          kanji: '客',
          label: 'Clients',
          note: 'Webs a mida per a negocis: disseny, desenvolupament i publicació, de principi a fi.',
          projects: [
            {
              index: '01',
              kanji: '家',
              name: 'Reformas Benlloch',
              site: 'reformasbenlloch.es',
              role: 'Web corporativa · Reformes integrals',
              summary:
                'Web per a una empresa de reformes integrals a Llíria (València): servicis de cuina i bany, treballs realitzats i una manera directa de demanar pressupost. To proper i lectura còmoda al mòbil.',
              tags: ['Angular', 'Disseny web', 'Responsive'],
              href: 'https://reformasbenlloch.es/',
            },
          ],
        },
      ],
    },
    skills: {
      label: 'Ferramentes',
      kanji: '道具',
      vertical: 'どうぐ',
      title: 'Amb què treballe',
      note: 'Un ofici, quatre calaixos. El que use a diari i el que defense en cada entrega.',
      groups: [
        {
          kanji: '言語',
          title: 'Llenguatges',
          items: ['TypeScript', 'JavaScript (ES2023)', 'HTML', 'SCSS'],
        },
        {
          kanji: '枠組',
          title: 'Frameworks i llibreries',
          items: ['Angular', 'Angular Material', 'RxJS', 'Signals'],
        },
        {
          kanji: '道具',
          title: 'Ferramentes',
          items: ['Git', 'npm', 'Vite', 'Storybook', 'Playwright', 'Figma'],
        },
        {
          kanji: '作法',
          title: 'Bones pràctiques',
          items: ['Accessibilitat WCAG AA', 'Core Web Vitals', 'Versionat semàntic', 'Proves'],
        },
      ],
    },
    contact: {
      label: 'Contacte',
      kanji: '連絡',
      vertical: 'れんらく',
      title: 'Parlem.',
      lead: 'Tens un projecte, una idea a mig dibuixar o un dubte sobre alguna de les meues llibreries? Escriu-me: ho llisc tot.',
      mailLabel: 'Escriu-me a',
      socialsLabel: 'Troba’m en',
      note: 'Respong en 24–48 h. Sense formalitats.',
    },
    footer: {
      note: 'Fet amb espai negatiu, a València.',
      rights: 'Tots els drets reservats.',
      toTop: 'Tornar a dalt',
    },
  },
};
