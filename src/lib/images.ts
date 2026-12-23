// Paths of the copies written by scripts/process-images.mjs
export const imageSrc = (file: string, width: number) => `/images/work/${file}-${width}.webp`;

// "/images/work/x-480.webp 480w, /images/work/x-828.webp 828w": the browser picks one
export const imageSrcSet = (file: string, widths: readonly number[]) =>
  widths.map((width) => `${imageSrc(file, width)} ${width}w`).join(", ");

export type Photo = {
  file: string;
  widths: readonly number[]; // the widths the script printed
  width: number;
  height: number;
  portrait?: { file: string; width: number }; // the crop for phones
};
