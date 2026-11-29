import { Directive, ElementRef, inject, input } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animationHost } from './animation-host';
import { DESKTOP_QUERY } from './scroll-animation.service';

/**
 * Pin curto (≤ 150% da tela) que escreve o progresso em `--pin-progress` (0–1) no host.
 * No celular não há pin: o progresso acompanha a passagem da seção pela tela.
 * Sem JS / movimento reduzido, `--pin-progress` fica no valor final (1) via CSS.
 */
@Directive({
  selector: '[appPinSection]',
  host: { '[attr.data-anim]': '"pin"' },
})
export class PinSectionDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** Comprimento do pin em % da altura da tela (máx. 150). */
  readonly appPinSection = input<number | string>(120);
  /** Elemento interno a fixar (padrão: o próprio host). */
  readonly pinTarget = input<string>('');

  constructor() {
    animationHost(this.el, ({ anim }) => {
      const set = (p: number) => this.el.style.setProperty('--pin-progress', p.toFixed(4));
      set(0);
      const mm = gsap.matchMedia();

      mm.add(DESKTOP_QUERY, () => {
        const length = Math.min(150, Number(this.appPinSection()) || 120);
        const pinEl = this.pinTarget() ? this.el.querySelector<HTMLElement>(this.pinTarget()) : this.el;
        ScrollTrigger.create({
          trigger: pinEl ?? this.el,
          start: 'top top',
          end: `+=${length}%`,
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          onUpdate: (self) => set(self.progress),
        });
        anim.markLayoutDirty();
      });

      mm.add('(max-width: 991.98px)', () => {
        ScrollTrigger.create({
          trigger: this.el,
          start: 'top 70%',
          end: 'bottom 70%',
          scrub: 0.4,
          onUpdate: (self) => set(self.progress),
        });
      });

      return () => this.el.style.removeProperty('--pin-progress');
    });
  }
}
