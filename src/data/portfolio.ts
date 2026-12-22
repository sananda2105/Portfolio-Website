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
  description: string;
}

export const CASE_STUDIES: CaseStudyCard[] = [
  {
    slug: 'echo-chambers',
    title: 'Echo Chambers',
    kind: 'Interaction design · music & emotional wellbeing · September 2025',
    summary: 'A music experience exploring the fine line between emotional comfort and dependence, through mood-led discovery and human-curated listening.',
    image: '/assets/work/echo-chambers-cover.svg',
    alt: 'Echo Chambers analog record-sleeve cover',
    href: '/work/echo-chambers',
    ready: true,
  },
  {
    slug: 'sotto',
    title: 'Sotto',
    kind: 'Conversational interfaces · product design · August 2026',
    summary: 'A quiet, context-aware travel companion that helps visitors discover the stories behind the places they explore.',
    image: '/assets/work/sotto.webp',
    alt: 'Sotto travel postcard case study cover',
    href: '/work/sotto',
    ready: true,
  },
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
  { src: '/assets/archive/photo/p000.webp', title: 'Baradari, afternoon shadows', description: 'Hard afternoon light slicing across stone colonnades into repeating geometry.' },
  { src: '/assets/archive/photo/p117.webp', title: 'Under the market canopy', description: 'Filtered daylight diffusing through fabric tarps above a busy bazaar lane.' },
  { src: '/assets/archive/photo/p174.webp', title: 'Jantar Mantar', description: 'Monumental astronomical angles meeting open sky in crisp midday contrast.' },
  { src: '/assets/archive/photo/p115.webp', title: 'Jali', description: 'Carved sandstone lattice turning harsh sun into delicate interior pattern.' },
  { src: '/assets/archive/photo/p094.webp', title: 'Turbans', description: 'Rhythm of saturated fabric folds and colour against a quiet street.' },
  { src: '/assets/archive/photo/p144.webp', title: 'Stairs', description: 'Stepped diagonal lines drawing the eye upward through light and shade.' },
  { src: '/assets/archive/photo/p053.webp', title: 'Leaf', description: 'Close study of surface veins and natural texture in soft sidelight.' },
  { src: '/assets/archive/photo/p118.webp', title: 'The bell', description: 'Weathered brass suspended in a quiet courtyard frame.' },
  { src: '/assets/archive/photo/p096.webp', title: 'Market', description: 'Layered textures and human movement framed within an old arcade.' },
  { src: '/assets/archive/photo/p123.webp', title: 'Shadow lines', description: 'Architectural shadows striping warm sandstone into abstract bars.' },
  { src: '/assets/archive/photo/p162.webp', title: 'Panna Meena Kund', description: 'Symmetrical stepwell geometry descending into cool still shadow.' },
  { src: '/assets/archive/photo/p054.webp', title: 'Door ring', description: 'Tactile ironwork resting against worn, painted timber.' },
  { src: '/assets/archive/photo/p130.webp', title: 'Birds on a wire', description: 'Minimal silhouettes spaced like notes across an evening sky.' },
  { src: '/assets/archive/photo/p177.webp', title: 'Columns', description: 'Receding pillars creating depth and cadence down a quiet veranda.' },
  { src: '/assets/archive/photo/p099.webp', title: 'Umbrellas', description: 'Overlapping canopies catching high sun in a tight street frame.' },
  { src: '/assets/archive/photo/p133.webp', title: 'Walking out', description: 'A lone figure stepping from deep interior shadow into bright courtyard light.' },
  { src: '/assets/archive/photo/p125.webp', title: 'Folds', description: 'Draped cloth study focusing on shadow gradients and soft edges.' },
  { src: '/assets/archive/photo/p192.webp', title: 'Amer Fort at night', description: 'Warm floodlit ramparts emerging against the dark Aravalli hills.' },
  { src: '/assets/archive/photo/p092.webp', title: 'Painted wall', description: 'Layered pigment and weathered plaster along an old city facade.' },
  { src: '/assets/archive/photo/p142.webp', title: 'Arches', description: 'Nested scalloped arches framing receding layers of daylight.' },
  { src: '/assets/archive/photo/p129.webp', title: 'Palm', description: 'Fronds radiating against clear sky in sharp botanical silhouette.' },
  { src: '/assets/archive/photo/p180.webp', title: 'Arch, Jantar Mantar', description: 'Curved masonry and calibrated shadow lines inside the observatory.' },
  { src: '/assets/archive/photo/p052.webp', title: 'Small idol, low light', description: 'A quiet alcove lit by a single warm source in deep shadow.' },
  { src: '/assets/archive/photo/p185.webp', title: 'Steps', description: 'Alternating treads and risers catching low-angle morning light.' },
  { src: '/assets/archive/photo/p179.webp', title: 'Window', description: 'A framed opening balancing warm interior stillness with bright street air.' },
  { src: '/assets/archive/photo/p194.webp', title: 'Amer Fort', description: 'Sandstone battlements stepping across the ridge in golden light.' },
  { src: '/assets/archive/photo/p235.webp', title: 'Sundial', description: 'The sweeping arc of the Samrat Yantra casting a razor-sharp shadow.' },
  { src: '/assets/archive/photo/p120.webp', title: 'Through the arch', description: 'A natural keyhole frame looking into sunlit courtyard life.' },
  { src: '/assets/archive/photo/p238.webp', title: 'Door', description: 'Heavy panelled wood and faded paint anchored in symmetry.' },
];


