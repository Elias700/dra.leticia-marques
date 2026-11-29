import { Directive, ElementRef, inject, input } from '@angular/core';
import { gsap } from 'gsap';
import { animationHost } from './animation-host';
import { DESKTOP_QUERY } from './scroll-animation.service';

/**
 * Parallax por scrub (clone A11). Por padrão desligado no celular.
 * Use em uma imagem com sobra (scale) dentro de um container com overflow: hidden,
 * ou em blocos de texto/camadas (valores pequenos).
 */
@Directive({
  selector: '[appParallax]',
  host: { '[attr.data-anim]': '"parallax"' },
})
export class ParallaxDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** Deslocamento em yPercent (de -v a +v). Negativo inverte o sentido. */
  readonly appParallax = input(10);
  /** Escala aplicada para evitar bordas aparecendo. */
  readonly parallaxScale = input(1);
  readonly parallaxMobile = input(false);
  /** Elemento que define o início/fim do efeito (padrão: o pai). */
  readonly parallaxTrigger = input<HTMLElement | null>(null);

  constructor() {
    animationHost(this.el, () => {
      const mm = gsap.matchMedia();
      const query = this.parallaxMobile() ? '(min-width: 0px)' : DESKTOP_QUERY;
      mm.add(query, () => {
        const amount = this.appParallax();
        gsap.fromTo(
          this.el,
          { yPercent: -amount, scale: this.parallaxScale() },
          {
            yPercent: amount,
            scale: this.parallaxScale(),
            ease: 'none',
            scrollTrigger: {
              trigger: this.parallaxTrigger() ?? this.el.parentElement ?? this.el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          },
        );
      });
    });
  }
}
