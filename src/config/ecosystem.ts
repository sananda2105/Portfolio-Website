export interface SelfPortraitConfig {
  src: string | null;
  alt: string;
  /** Horizontal offset inside the reserved right 42% zone (in %) */
  offsetX: number;
  /** Vertical offset from bottom (in %) */
  offsetY: number;
  /** Relative scale multiplier */
  scale: number;
}

export const SELF_PORTRAIT_CONFIG: SelfPortraitConfig = {
  src: null,
  alt: 'Illustrated self-portrait of Sananda Sengupta',
  offsetX: 0,
  offsetY: 0,
  scale: 1,
};

export const HERO_COPY = {
  hello: "Hello, I'm",
  name: 'Sananda Sengupta',
  philosophy:
    'Interaction design student — starting with people, research and quiet observation before pixels.',
  invite: 'Come downstream with me.',
} as const;

export interface DawnStop {
  /** Normalized scroll position 0..1 */
  at: number;
  top: [number, number, number];
  bottom: [number, number, number];
  waterAlpha: number;
  /** Guide firefly presence factor 1 -> 0 */
  fireflyPresence: number;
}

/**
 * Gradual darkness-to-dawn progression across the river ecosystem.
 * Night pond -> intimate lotus pond -> clearer river -> textured delta -> soft dawn sea.
 */
export const DAWN_STOPS: ReadonlyArray<DawnStop> = [
  {
    at: 0.0,
    top: [14, 20, 18],
    bottom: [14, 20, 18],
    waterAlpha: 0.04,
    fireflyPresence: 1.0,
  },
  {
    at: 0.2,
    top: [16, 26, 23],
    bottom: [20, 34, 30],
    waterAlpha: 0.07,
    fireflyPresence: 0.72,
  },
  {
    at: 0.45,
    top: [20, 36, 32],
    bottom: [24, 44, 39],
    waterAlpha: 0.1,
    fireflyPresence: 0.45,
  },
  {
    at: 0.72,
    top: [19, 34, 29],
    bottom: [21, 39, 35],
    waterAlpha: 0.09,
    fireflyPresence: 0.22,
  },
  {
    at: 1.0,
    top: [19, 44, 44],
    bottom: [24, 58, 58],
    waterAlpha: 0.08,
    fireflyPresence: 0.0,
  },
];

export interface NavDestination {
  num: string;
  label: string;
  href: string;
  kind: 'hash' | 'route' | 'resume';
}

export const NAV_DESTINATIONS: ReadonlyArray<NavDestination> = [
  { num: '01', label: 'Work', href: '#work', kind: 'hash' },
  { num: '02', label: 'About', href: '#about', kind: 'hash' },
  { num: '03', label: 'Process', href: '#process', kind: 'hash' },
  { num: '04', label: 'Archive', href: '/archive', kind: 'route' },
  { num: '05', label: 'Resume ↗', href: '#resume', kind: 'resume' },
  { num: '06', label: 'Contact', href: '#contact', kind: 'hash' },
];
