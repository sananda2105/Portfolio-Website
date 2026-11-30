export interface CaseStudyCard {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  image: string;
  alt: string;
  href: string;
  ready: boolean;
}

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
  exampleProject?: string;
  exampleText?: string;
}

export interface ArtPiece {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export interface PhotoPiece {
  src: string;
  title: string;
}

export const CASE_STUDIES: CaseStudyCard[] = [
  {
    slug: 'smp',
    title: 'A change that sticks',
    kind: 'Awareness campaign · field research · rural Rajasthan',
    summary:
      'Posters were too public. Private, take-home brochures got women talking about sustainable menstrual products.',
    image: '/assets/work/smp.webp',
    alt: 'Hindi-language brochures designed for the campaign',
    href: '/work/smp',
    ready: true,
  },
  {
    slug: 'kintsugi',
    title: 'Kintsugi',
    kind: 'Behaviour design · mobile app concept · solo, 5 weeks',
    summary:
      'Turning repair into identity, so sustainable choices feel personal instead of dutiful.',
    image: '/assets/work/kintsugi.webp',
    alt: 'Kintsugi case study cover with geometric shapes',
    href: '#kintsugi',
    ready: false,
  },
  {
    slug: 'culturelink',
    title: 'CultureLink',
    kind: 'Digital product design · personal project · 2023',
    summary: 'Making art and culture as easy to discover as music.',
    image: '/assets/work/culturelink.webp',
    alt: 'CultureLink case study cover with primary-colour shapes',
    href: '#culturelink',
    ready: false,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Research and discovery',
    description:
      'Interviews, surveys and field observation to understand the problem before proposing anything.',
    exampleProject: 'A change that sticks',
    exampleText: 'Fieldwork in rural Rajasthan for ',
  },
  {
    num: '02',
    title: 'Framing',
    description:
      'Naming the real problem, then ideating widely and testing directions against what the research said.',
    exampleProject: 'Kintsugi',
    exampleText: ": the strongest barrier wasn't denial. It was irrelevance.",
  },
  {
    num: '03',
    title: 'Prototyping and iteration',
    description:
      'Rough prototypes early, usability tests often. Each round narrows the design toward what works.',
    exampleProject: 'Kintsugi',
    exampleText:
      ': three concepts, Rooted, Ripple and Shift, explored before one took shape.',
  },
  {
    num: '04',
    title: 'Testing and validation',
    description:
      "Test results decide what stays. If the evidence disagrees with my favourite idea, the evidence wins.",
    exampleProject: 'A change that sticks',
    exampleText:
      ': posters were ignored in the field; take-home brochures got women talking.',
  },
  {
    num: '05',
    title: 'Documentation',
    description:
      'Decisions, rationale and specs written down so anyone can pick the work up and understand why.',
  },
  {
    num: '06',
    title: 'Reflection',
    description:
      "What worked, what I'd change, and what I'd test next before calling it done.",
  },
];

export const ART_PIECES: ArtPiece[] = [
  {
    src: '/assets/archive/art/lotus.webp',
    alt: 'Lotus, by Sananda',
    title: 'Lotus',
    caption: 'Digital painting. The flower that blooms in About.',
  },
  {
    src: '/assets/archive/art/tiger-swim.webp',
    alt: 'Tiger, by Sananda',
    title: 'Tiger, swimming',
    caption: 'Digital. Seen from above, crossing the river at the delta.',
  },
  {
    src: '/assets/archive/art/tiger.webp',
    alt: 'Tiger, by Sananda',
    title: 'Tiger',
    caption: 'Acrylic on paper.',
  },
  {
    src: '/assets/archive/art/fish.webp',
    alt: 'Fish study, by Sananda',
    title: 'Fish study',
    caption: 'Digital, four colourways. The teal one swims the river.',
  },
  {
    src: '/assets/archive/art/river.webp',
    alt: 'River, by Sananda',
    title: 'River',
    caption: "Digital. The texture behind the site's river.",
  },
];

export const JAIPUR_PHOTOS: PhotoPiece[] = [
  { src: '/assets/archive/photo/p000.webp', title: 'Baradari, afternoon shadows' },
  { src: '/assets/archive/photo/p117.webp', title: 'Under the market canopy' },
  { src: '/assets/archive/photo/p174.webp', title: 'Jantar Mantar' },
  { src: '/assets/archive/photo/p115.webp', title: 'Jali' },
  { src: '/assets/archive/photo/p094.webp', title: 'Turbans' },
  { src: '/assets/archive/photo/p144.webp', title: 'Stairs' },
  { src: '/assets/archive/photo/p053.webp', title: 'Leaf' },
  { src: '/assets/archive/photo/p118.webp', title: 'The bell' },
  { src: '/assets/archive/photo/p096.webp', title: 'Market' },
  { src: '/assets/archive/photo/p123.webp', title: 'Shadow lines' },
  { src: '/assets/archive/photo/p162.webp', title: 'Panna Meena Kund' },
  { src: '/assets/archive/photo/p054.webp', title: 'Door ring' },
  { src: '/assets/archive/photo/p130.webp', title: 'Birds on a wire' },
  { src: '/assets/archive/photo/p177.webp', title: 'Columns' },
  { src: '/assets/archive/photo/p099.webp', title: 'Umbrellas' },
  { src: '/assets/archive/photo/p133.webp', title: 'Walking out' },
  { src: '/assets/archive/photo/p125.webp', title: 'Folds' },
  { src: '/assets/archive/photo/p192.webp', title: 'Amer Fort at night' },
  { src: '/assets/archive/photo/p092.webp', title: 'Painted wall' },
  { src: '/assets/archive/photo/p142.webp', title: 'Arches' },
  { src: '/assets/archive/photo/p129.webp', title: 'Palm' },
  { src: '/assets/archive/photo/p180.webp', title: 'Arch, Jantar Mantar' },
  { src: '/assets/archive/photo/p052.webp', title: 'Small idol, low light' },
  { src: '/assets/archive/photo/p185.webp', title: 'Steps' },
  { src: '/assets/archive/photo/p179.webp', title: 'Window' },
  { src: '/assets/archive/photo/p194.webp', title: 'Amer Fort' },
  { src: '/assets/archive/photo/p235.webp', title: 'Sundial' },
  { src: '/assets/archive/photo/p120.webp', title: 'Through the arch' },
  { src: '/assets/archive/photo/p238.webp', title: 'Door' },
];
