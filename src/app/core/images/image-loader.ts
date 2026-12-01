import { IMAGE_CONFIG, IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { Provider } from '@angular/core';

/**
 * Loader do NgOptimizedImage para as imagens geradas por `npm run images`
 * (public/img/<nome>-<largura>.webp). O `ngSrc` recebe só o nome, ex.: ngSrc="dra-retrato".
 */
const AVAILABLE: Record<string, readonly number[]> = {
  'dra-retrato': [480, 768, 1080, 1440],
  'dra-rosto': [480, 768, 1080, 1440],
  'dra-consulta': [480, 768, 1080, 1440],
  'dra-peeling': [480, 768, 1080, 1440],
  logo: [240, 480, 960],
  'logo-simbolo': [240, 480],
};

const BREAKPOINTS = [240, 480, 768, 1080, 1440];

export function siteImageLoader(config: ImageLoaderConfig): string {
  const widths = AVAILABLE[config.src] ?? [1080];
  const wanted = config.width ?? 1080;
  const width = widths.find((w) => w >= wanted) ?? widths[widths.length - 1];
  return `/img/${config.src}-${width}.webp`;
}

export const IMAGE_PROVIDERS: Provider[] = [
  { provide: IMAGE_LOADER, useValue: siteImageLoader },
  { provide: IMAGE_CONFIG, useValue: { breakpoints: BREAKPOINTS, placeholderResolution: 40 } },
];
