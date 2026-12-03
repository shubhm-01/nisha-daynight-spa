export type ImageAsset = { src: string; fallback: string; alt: string };
export type SpaImages = Record<string, ImageAsset | ImageAsset[] | string>;

// Browser runtime source: ./images.js. All external photo URLs and fallbacks are centralised there.
// Developer note: replace external image URLs with approved venue photography when available.
