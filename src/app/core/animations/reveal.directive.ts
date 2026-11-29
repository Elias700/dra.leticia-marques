import { Directive, ElementRef, inject, input } from '@angular/core';
import { gsap } from 'gsap';
import { animationHost, enterTrigger } from './animation-host';
import { HorizontalScrollDirective } from './horizontal-scroll.directive';

/**
 * Fade + subida na entrada (clone A8 "ctn"), uma vez, com gatilho cedo.
 * `appReveal="children"` anima os filhos diretos em stagger.
 */
@Directive({
  selector: '[appReveal]',
  host: { '[attr.data-anim]': '"reveal"' },
})
export class RevealDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly horizontal = inject(HorizontalScrollDirective, { optional: true });

  /** '' = o próprio elemento; 'children' = filhos diretos; ou um seletor CSS. */
  readonly appReveal = input<string>('');
  readonly revealY = input(36);
  readonly revealDelay = input(0);
  readonly revealStagger = input(0.08);

  constructor() {
    animationHost(this.el, async ({ add }) => {
      const container = this.horizontal ? ((await this.horizontal.ready)?.tween ?? null) : null;
      add(() => {
        const mode = this.appReveal();
        const targets: Element[] | HTMLElement =
          mode === 'children'
            ? Array.from(this.el.children)
            : mode
              ? Array.from(this.el.querySelectorAll(mode))
              : this.el;

        gsap.from(targets, {
          opacity: 0,
          y: this.revealY(),
          duration: 0.8,
          ease: 'expo.out',
          delay: this.revealDelay(),
          stagger: this.revealStagger(),
          clearProps: 'transform',
          scrollTrigger: enterTrigger(this.el, container),
        });
      });
    });
  }
}
