import { Directive, ElementRef, inject, input } from '@angular/core';
import { gsap } from 'gsap';
import { animationHost, enterTrigger } from './animation-host';
import { HorizontalScrollDirective } from './horizontal-scroll.directive';

/**
 * Revelação por máscara diagonal + zoom interno (clone A10 "slide").
 * O host deve ter overflow: hidden; o primeiro filho é escalado.
 */
@Directive({
  selector: '[appImageMask]',
  host: { '[attr.data-anim]': '"mask"' },
})
export class ImageMaskDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly horizontal = inject(HorizontalScrollDirective, { optional: true });

  readonly appImageMask = input<'left' | 'up' | ''>('left');
  readonly maskDelay = input(0);

  constructor() {
    animationHost(this.el, async ({ add }) => {
      const container = this.horizontal ? ((await this.horizontal.ready)?.tween ?? null) : null;
      add(() => {
        const inner = this.el.firstElementChild;
        const from =
          this.appImageMask() === 'up'
            ? 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)'
            : 'polygon(100% 0%, 100% 0%, 100% 100%, 125% 100%)';
        const tl = gsap.timeline({ delay: this.maskDelay(), scrollTrigger: enterTrigger(this.el, container) });
        tl.fromTo(
          this.el,
          { clipPath: from },
          { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 1.1, ease: 'brandInOut', clearProps: 'clipPath' },
          0,
        );
        if (inner) {
          tl.fromTo(inner, { scale: 1.35, xPercent: 12 }, { scale: 1, xPercent: 0, duration: 1.1, ease: 'brandInOut', clearProps: 'transform' }, 0);
        }
      });
    });
  }
}
