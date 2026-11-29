import { Directive, ElementRef, inject, input } from '@angular/core';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animationHost, horizontalContainer } from './animation-host';
import { HorizontalScrollDirective } from './horizontal-scroll.directive';

/**
 * Assinatura da marca: ao entrar na tela, um brilho quente dourado/rosé (radial em ::after,
 * mix-blend-mode: soft-light) floresce sobre a foto e se acomoda. Uma vez, ~0.9s.
 * O estado de repouso (opacidade baixa) existe também sem JS.
 */
@Directive({
  selector: '[appSkinGlow]',
  host: {
    class: 'skin-glow',
    '[style.--glow-x]': 'glowX()',
    '[style.--glow-y]': 'glowY()',
  },
})
export class SkinGlowDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly horizontal = inject(HorizontalScrollDirective, { optional: true });

  readonly appSkinGlow = input<'scroll' | 'intro' | ''>('scroll');
  readonly glowX = input('45%');
  readonly glowY = input('35%');

  constructor() {
    animationHost(this.el, async ({ anim, add }) => {
      const glow = () => this.el.classList.add('is-glowing');
      if (this.appSkinGlow() === 'intro' && anim.introWillPlay) {
        anim.introReveal.then(() => setTimeout(glow, 450));
        return;
      }
      const rawContainer = this.horizontal ? ((await this.horizontal.ready)?.tween ?? null) : null;
      const container = horizontalContainer(this.el, rawContainer);
      add(() => {
        ScrollTrigger.create({
          trigger: this.el,
          ...(container ? { containerAnimation: container, start: 'left 70%' } : { start: 'top 70%' }),
          once: true,
          onEnter: glow,
        });
      });
    });
  }
}
