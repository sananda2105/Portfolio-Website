export type LightingPresetId = 'night' | 'moonlight' | 'dusk';

export interface LightingPreset {
  label: string;
  dark: [number, number, number];
  max: number;
}

/**
 * Environmental darkness presets retained from the FireflyHero prototype.
 * Swap ACTIVE_LIGHTING_PRESET to adapt the hero darkness to different river moods.
 */
export const LIGHTING_PRESETS: Record<LightingPresetId, LightingPreset> = {
  night: { label: 'Night', dark: [6, 9, 8], max: 1.0 },
  moonlight: { label: 'Moonlight', dark: [10, 18, 30], max: 0.86 },
  dusk: { label: 'Dusk', dark: [32, 22, 26], max: 0.74 },
};

export const ACTIVE_LIGHTING_PRESET: LightingPresetId = 'night';

export const GRADIENT_PROFILE: ReadonlyArray<readonly [number, number]> = [
  [0, 1],
  [0.45, 0.97],
  [0.75, 0.62],
  [1, 0],
];

export interface FireflySeed {
  sz: number;
  sp: number;
  ag: number;
  wa: number;
  wf: number;
  ph: number;
  ff: number;
  br: number;
  ha: number;
  hf: number;
  sd: number;
  lg: number;
  lm: number;
  lc: number;
}

export const REF_VIEWPORT = { W: 1280, H: 800, RB: 360, RS: 225 } as const;

export const SCATTER_REF: ReadonlyArray<readonly [number, number]> = [
  [113, 721],
  [1169, 418],
  [383, 721],
  [383, 83],
  [107, 74],
  [889, 388],
  [888, 752],
  [642, 403],
  [119, 383],
  [890, 63],
  [1166, 724],
  [650, 82],
  [370, 389],
  [1196, 70],
  [645, 720],
];

export const GATHER_REF: ReadonlyArray<readonly [number, number]> = [
  [232, 702],
  [921, 691],
  [243, 716],
  [272, 581],
  [72, 612],
  [720, 640],
  [674, 763],
  [542, 558],
  [62, 641],
  [662, 605],
  [733, 734],
  [480, 556],
  [206, 679],
  [910, 681],
  [363, 776],
];

export const MENU_REF: ReadonlyArray<readonly [number, number, number]> = [
  [1152, 219, 0],
  [1047, 327, 1],
  [1010, 427, 2],
  [936, 514, 3],
  [1040, 224, 0],
  [1075, 325, 1],
  [1181, 443, 2],
  [1026, 528, 3],
  [1108, 216, 0],
  [1061, 325, 1],
  [1141, 440, 2],
  [944, 554, 3],
  [1022, 197, 0],
  [1141, 332, 1],
  [1002, 443, 2],
];

export const LINKS_REF: ReadonlyArray<readonly [number, number]> = [
  [1105.0, 204],
  [1125.0, 314],
  [1052.5, 424],
  [1070.0, 534],
];

export const SPAWN_REF: ReadonlyArray<readonly [number, number]> = [
  [-30, 429],
  [1310, 280],
  [429, 830],
  [268, -30],
  [-30, 130],
  [1310, 175],
  [858, 830],
  [1212, -30],
  [-30, 183],
  [1310, 111],
  [1201, 830],
  [679, -30],
  [-30, 340],
  [1310, 232],
  [748, 830],
];

export const FIREFLY_SEEDS: ReadonlyArray<FireflySeed> = [
  { sz: 2.7, sp: 344, ag: 2.15, wa: 75, wf: 0.62, ph: 5.3, ff: 0.7, br: 0.83, ha: 18.3, hf: 0.3, sd: 1.49, lg: 0.88, lm: 0.16, lc: 0.2 },
  { sz: 2.89, sp: 348, ag: 2.41, wa: 73, wf: 0.62, ph: 2.37, ff: 1.29, br: 0.88, ha: 25.4, hf: 0.233, sd: 0.72, lg: 0.3, lm: 0.03, lc: 0.11 },
  { sz: 2.99, sp: 377, ag: 2.51, wa: 100, wf: 1.12, ph: 4.36, ff: 1.01, br: 0.9, ha: 22.6, hf: 0.185, sd: 1.6, lg: 0.25, lm: 0.17, lc: 0.31 },
  { sz: 2.81, sp: 331, ag: 3.32, wa: 90, wf: 0.96, ph: 0.07, ff: 0.91, br: 0.86, ha: 15.5, hf: 0.241, sd: 0.99, lg: 0.74, lm: 0.23, lc: 0.32 },
  { sz: 2.16, sp: 283, ag: 3.03, wa: 103, wf: 0.78, ph: 5.29, ff: 1.19, br: 0.71, ha: 21.6, hf: 0.296, sd: 2.21, lg: 0.47, lm: 0.19, lc: 0.07 },
  { sz: 3.09, sp: 391, ag: 2.67, wa: 93, wf: 1.08, ph: 4.59, ff: 0.6, br: 0.93, ha: 22.9, hf: 0.225, sd: 0.33, lg: 0.38, lm: 0.22, lc: 0.31 },
  { sz: 2.71, sp: 342, ag: 2.04, wa: 56, wf: 0.85, ph: 4.08, ff: 0.64, br: 0.84, ha: 21.6, hf: 0.234, sd: 1.61, lg: 0.42, lm: 0.08, lc: 0.02 },
  { sz: 1.75, sp: 226, ag: 2.25, wa: 59, wf: 0.53, ph: 2.92, ff: 0.77, br: 0.61, ha: 20.6, hf: 0.226, sd: 1.93, lg: 0.81, lm: 0.0, lc: 0.16 },
  { sz: 2.03, sp: 258, ag: 2.16, wa: 103, wf: 0.8, ph: 0.23, ff: 0.97, br: 0.68, ha: 13.3, hf: 0.218, sd: 1.25, lg: 0.52, lm: 0.34, lc: 0.33 },
  { sz: 2.3, sp: 305, ag: 2.9, wa: 71, wf: 0.61, ph: 3.74, ff: 0.93, br: 0.74, ha: 25.4, hf: 0.294, sd: 0.88, lg: 0.32, lm: 0.31, lc: 0.0 },
  { sz: 1.71, sp: 234, ag: 2.86, wa: 55, wf: 1.0, ph: 5.6, ff: 0.77, br: 0.6, ha: 18.0, hf: 0.161, sd: 1.8, lg: 0.88, lm: 0.13, lc: 0.38 },
  { sz: 3.24, sp: 388, ag: 2.36, wa: 114, wf: 0.9, ph: 2.61, ff: 0.72, br: 0.96, ha: 25.8, hf: 0.209, sd: 1.1, lg: 0.43, lm: 0.04, lc: 0.25 },
  { sz: 2.34, sp: 284, ag: 3.09, wa: 103, wf: 0.51, ph: 3.34, ff: 0.68, br: 0.75, ha: 25.1, hf: 0.261, sd: 0.53, lg: 0.24, lm: 0.05, lc: 0.4 },
  { sz: 2.06, sp: 271, ag: 2.66, wa: 90, wf: 0.98, ph: 4.67, ff: 0.55, br: 0.68, ha: 22.6, hf: 0.174, sd: 2.27, lg: 0.3, lm: 0.1, lc: 0.21 },
  { sz: 2.38, sp: 291, ag: 3.04, wa: 86, wf: 0.53, ph: 1.59, ff: 0.84, br: 0.76, ha: 24.8, hf: 0.28, sd: 0.45, lg: 0.01, lm: 0.27, lc: 0.17 },
];
