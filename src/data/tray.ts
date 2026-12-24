// The most defects a kilogram may have in each grade, from the best.
// Y3 has no number per kilogram, so it is not here. Source: Coffee Industry Corporation, in CREDITS.md
export const gradeLimits = [
  { grade: "A", limit: 10 },
  { grade: "B", limit: 30 },
  { grade: "Y", limit: 70 },
  { grade: "Y2", limit: 150 },
];

// How much each defect counts, from the same source
export const defectWeights = {
  black: 1,
  sour: 1,
  largeStone: 2,
  mediumStone: 1,
  largeStick: 2,
  mediumStick: 1,
};

export type DefectKind = keyof typeof defectWeights;

// The tray stands for 100 grams: ten trays make a kilogram
export const traysPerKilo = 10;

// Size of tray.webp and tray-defects.webp, in pixels
export const traySize = { width: 1200, height: 900 };

// Where each defect is in tray-defects.webp, in pixels
export const trayDefects: {
  kind: DefectKind;
  x: number;
  y: number;
  width: number;
  height: number;
}[] = [
  { kind: "black", x: 112, y: 116, width: 132, height: 140 },
  { kind: "largeStick", x: 290, y: 85, width: 320, height: 156 },
  { kind: "sour", x: 733, y: 93, width: 89, height: 132 },
  { kind: "mediumStone", x: 1056, y: 134, width: 79, height: 72 },
  { kind: "sour", x: 122, y: 363, width: 119, height: 134 },
  { kind: "largeStone", x: 326, y: 313, width: 135, height: 161 },
  { kind: "black", x: 659, y: 391, width: 127, height: 106 },
  { kind: "mediumStick", x: 1001, y: 329, width: 164, height: 231 },
  { kind: "black", x: 247, y: 682, width: 147, height: 153 },
  { kind: "sour", x: 921, y: 701, width: 119, height: 111 },
];
