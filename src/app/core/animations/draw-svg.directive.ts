import { Directive, ElementRef, inject, input } from '@angular/core';
import { gsap } from 'gsap';
import { animationHost, enterTrigger } from './animation-host';
import { HorizontalScrollDirective } from './horizontal-scroll.directive';

/**
 * Linhas botânicas douradas desenhadas no scroll (stroke-dashoffset), como no clone A16.
 * 'once': desenha ao entrar; 'scrub': acompanha o scroll.
 */
@Directive({
  selector: '[appDrawSvg]',
  host: { '[attr.data-anim]': '"draw"' },
})
export class DrawSvgDirective {
  private readonly el = inject<ElementRef<SVGSVGElement>>(ElementRef).nativeElement;
  private readonly horizontal = inject(HorizontalScrollDirective, { optional: true });

  readonly appDrawSvg = input<'once' | 'scrub' | ''>('once');
  readonly drawDuration = input(1.6);
  readonly drawDelay = input(0);

  constructor() {
    animationHost(this.el as unknown as HTMLElement, async ({ add }) => {
      const container = this.horizontal ? ((await this.horizontal.ready)?.tween ?? null) : null;
      add(() => {
        const strokes = Array.from(
          this.el.querySelectorAll<SVGGeometryElement>('path, line, polyline, circle, ellipse'),
        ).filter((s) => !s.hasAttribute('data-no-draw'));
        if (!strokes.length) return;

        strokes.forEach((s) => {
          const len = Math.ceil(s.getTotalLength()) + 1;
          gsap.set(s, { strokeDasharray: len, strokeDashoffset: len });
        });

        const scrub = this.appDrawSvg() === 'scrub';

        gsap.to(strokes, {
          strokeDashoffset: 0,
          duration: scrub ? 1 : this.drawDuration(),
          delay: scrub ? 0 : this.drawDelay(),
          ease: scrub ? 'none' : 'power2.inOut',
          stagger: scrub ? 0.05 : 0.09,
          onComplete: () => strokes.forEach((s) => gsap.set(s, { clearProps: 'strokeDasharray,strokeDashoffset' })),
          scrollTrigger: scrub
            ? { trigger: this.el, start: 'top 85%', end: 'bottom 40%', scrub: 0.6 }
            : enterTrigger(this.el, container),
        });
      });
    });
  }
}
