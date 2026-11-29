import { Directive, ElementRef, inject, input } from '@angular/core';
import { gsap } from 'gsap';
import { animationHost } from './animation-host';
import { DESKTOP_QUERY, FINE_POINTER_QUERY } from './scroll-animation.service';

/**
 * Botão magnético (clone A21): segue o cursor com power4.out e volta com elastic.out.
 * Só desktop com mouse; nunca no toque.
 */
@Directive({ selector: '[appMagnetic]' })
export class MagneticDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** Força em px no deslocamento máximo. */
  readonly appMagnetic = input<number | ''>(14);

  constructor() {
    animationHost(this.el, () => {
      const mm = gsap.matchMedia();
      mm.add(`${DESKTOP_QUERY} and ${FINE_POINTER_QUERY}`, () => {
        const strength = Number(this.appMagnetic()) || 14;
        const inner = this.el.querySelector<HTMLElement>('[data-magnetic-inner]');
        const xTo = gsap.quickTo(this.el, 'x', { duration: 0.9, ease: 'power4.out' });
        const yTo = gsap.quickTo(this.el, 'y', { duration: 0.9, ease: 'power4.out' });
        const ixTo = inner ? gsap.quickTo(inner, 'x', { duration: 1.1, ease: 'power4.out' }) : null;
        const iyTo = inner ? gsap.quickTo(inner, 'y', { duration: 1.1, ease: 'power4.out' }) : null;

        const move = (e: PointerEvent) => {
          const r = this.el.getBoundingClientRect();
          const dx = (e.clientX - r.left) / r.width - 0.5;
          const dy = (e.clientY - r.top) / r.height - 0.5;
          xTo(Math.round(dx * strength * 2));
          yTo(Math.round(dy * strength * 2));
          ixTo?.(Math.round(dx * strength));
          iyTo?.(Math.round(dy * strength));
        };
        const leave = () => {
          gsap.to(this.el, { x: 0, y: 0, duration: 1.2, ease: 'elastic.out(1, 0.35)' });
          if (inner) gsap.to(inner, { x: 0, y: 0, duration: 1.2, ease: 'elastic.out(1, 0.35)' });
        };

        this.el.addEventListener('pointermove', move);
        this.el.addEventListener('pointerleave', leave);
        return () => {
          this.el.removeEventListener('pointermove', move);
          this.el.removeEventListener('pointerleave', leave);
          gsap.set([this.el, inner].filter(Boolean), { clearProps: 'transform' });
        };
      });
    });
  }
}
