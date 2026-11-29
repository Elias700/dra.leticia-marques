import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE } from '../data/site-content';
import { buildJsonLd } from './json-ld';

/**
 * Metatags, canonical, robots, Open Graph, Twitter Card e JSON-LD.
 * Executado no SSR/prerender: tudo sai no HTML estático.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  apply(): void {
    const url = SITE.url ? `${SITE.url}/` : '';
    const image = SITE.url ? `${SITE.url}${SITE.ogImage}` : SITE.ogImage;

    this.title.setTitle(SITE.title);
    this.setName('description', SITE.description);
    // Enquanto não lança: noindex, nofollow (AGENTS.md §8).
    this.setName('robots', SITE.launched ? 'index, follow, max-image-preview:large' : 'noindex, nofollow');
    this.setName('theme-color', SITE.themeColor);
    this.setName('author', 'Drª. Letícia Marques');
    this.setName('format-detection', 'telephone=no');

    this.setProperty('og:type', 'website');
    this.setProperty('og:locale', SITE.locale);
    this.setProperty('og:site_name', SITE.shortName);
    this.setProperty('og:title', SITE.title);
    this.setProperty('og:description', SITE.description);
    this.setProperty('og:image', image);
    this.setProperty('og:image:width', '1200');
    this.setProperty('og:image:height', '630');
    this.setProperty('og:image:alt', 'Drª. Letícia Marques — Saúde da Pele e Estética Médica');
    if (url) this.setProperty('og:url', url);

    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:title', SITE.title);
    this.setName('twitter:description', SITE.description);
    this.setName('twitter:image', image);

    if (url) this.setCanonical(url);
    this.setJsonLd(buildJsonLd());
  }

  private setName(name: string, content: string): void {
    this.meta.updateTag({ name, content }, `name="${name}"`);
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content }, `property="${property}"`);
  }

  private setCanonical(href: string): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private setJsonLd(data: object): void {
    const id = 'ld-json';
    // Evita duplicar ao hidratar (o SSR já inseriu o script).
    if (this.doc.getElementById(id)) return;
    const script = this.doc.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
    this.doc.head.appendChild(script);
  }
}
