import { Directive, ElementRef, inject, input } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animationHost } from './animation-host';

/**
 * Faixa tipográfica infinita que acelera e inverte com a velocidade do scroll
 * (mesma lógica de velocidade do clone A25). O host deve conter [data-marquee-track]
 * com o conteúdo duplicado (a 2ª cópia com aria-hidden).
 */
@Directive({
  selector: '[appMarquee]',
  host: { '[attr.data-anim]': '"marquee"' },
})
export class MarqueeDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** Segundos para uma volta completa. */
  readonly appMarquee = input<number | ''>(38);

  constructor() {
    animationHost(this.el, () => {
      const track = this.el.querySelector<HTMLElement>('[data-marquee-track]');
      if (!track) return;

      const loop = gsap.to(track, {
        xPercent: -50,
        ease: 'none',
        duration: Number(this.appMarquee()) || 38,
        repeat: -1,
      });

      let direction = 1;
      let settle: gsap.core.Tween | undefined;
      ScrollTrigger.create({
        trigger: this.el,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
        onUpdate: (self) => {
          const v = self.getVelocity();
          if (v !== 0) direction = v > 0 ? 1 : -1;
          const boost = Math.min(5, 1 + Math.abs(v) / 350);
          settle?.kill();
          gsap.to(loop, { timeScale: direction * boost, duration: 0.25, overwrite: true });
          settle = gsap.to(loop, { timeScale: direction, duration: 1.2, delay: 0.25, ease: 'power2.out' });
        },
      });
    });
  }
}
