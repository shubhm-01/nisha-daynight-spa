import { IMAGES as runtimeImages } from "./images.js";
export type ImageAsset = { src: string; fallback: string; alt: string };
export type SpaImages = Record<string, ImageAsset | ImageAsset[] | string>;
export const IMAGES = runtimeImages as SpaImages;
// URL source and fallback registry: ./images.js (browser-ready static runtime).
// Developer note: replace these central image pairs with approved venue photography when available.
