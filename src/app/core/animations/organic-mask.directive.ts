import { DOCUMENT } from '@angular/common';
import { Directive, ElementRef, inject, input } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animationHost, horizontalContainer } from './animation-host';
import { HorizontalScrollDirective } from './horizontal-scroll.directive';

export type OrganicShape = 'a' | 'b' | 'c';
export type OrganicTrigger = 'scroll' | 'intro' | 'none';

let uid = 0;

/**
 * Assinatura da marca: a foto surge por uma máscara orgânica (SVG clipPath com curvas suaves,
 * em objectBoundingBox) que cresce de um ponto até cobrir a imagem, com leve zoom-out da foto.
 *
 * Sem JS a forma final já é aplicada via CSS (classe .organic-<forma>, definida no SvgDefsComponent),
 * então nada fica escondido.
 */
@Directive({
  selector: '[appOrganicMask]',
  host: {
    class: 'organic',
    '[attr.data-shape]': 'appOrganicMask()',
    '[attr.data-anim]': '"organic"',
  },
})
export class OrganicMaskDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly doc = inject(DOCUMENT);
  private readonly horizontal = inject(HorizontalScrollDirective, { optional: true });

  readonly appOrganicMask = input<OrganicShape>('a');
  readonly maskTrigger = input<OrganicTrigger>('scroll');
  /** Ponto de origem do crescimento (0–1). */
  readonly maskOriginX = input(0.5);
  readonly maskOriginY = input(0.62);
  readonly maskDelay = input(0);

  constructor() {
    animationHost(this.el, async ({ anim, add }) => {
      const trigger = this.maskTrigger();
      if (trigger === 'none') return;
      if (trigger === 'intro' && !anim.introWillPlay) return;

      const rawContainer = this.horizontal ? ((await this.horizontal.ready)?.tween ?? null) : null;
      const container = horizontalContainer(this.el, rawContainer);

      add(() => {
        const source = this.doc.getElementById(`om-${this.appOrganicMask()}`);
        const defs = source?.parentElement;
        if (!source || !defs) return;

        // Clipe próprio desta instância (o original é compartilhado).
        const id = `om-${this.appOrganicMask()}-${++uid}`;
        const clip = source.cloneNode(true) as SVGClipPathElement;
        clip.id = id;
        defs.appendChild(clip);
        const shape = clip.querySelector('path');
        if (!shape) return;

        this.el.style.clipPath = `url(#${id})`;
        const img = this.el.querySelector('img');
        const ox = this.maskOriginX();
        const oy = this.maskOriginY();
        const state = { s: 0.001, r: -10 };
        const apply = () =>
          shape.setAttribute(
            'transform',
            `translate(${ox} ${oy}) rotate(${state.r}) scale(${state.s}) translate(${-ox} ${-oy})`,
          );
        apply();

        const tl = gsap.timeline({
          paused: true,
          delay: this.maskDelay(),
          onComplete: () => {
            // Libera o clone e volta ao clipe estático compartilhado.
            this.el.style.clipPath = '';
            clip.remove();
          },
        });
        tl.to(state, { s: 1, r: 0, duration: 1.1, ease: 'brandInOut', onUpdate: apply }, 0);
        if (img) tl.fromTo(img, { scale: 1.14 }, { scale: 1, duration: 1.4, ease: 'expo.out', clearProps: 'scale' }, 0);

        if (trigger === 'intro') {
          anim.introReveal.then(() => tl.play());
        } else {
          ScrollTrigger.create({
            trigger: this.el,
            ...(container ? { containerAnimation: container, start: 'left 80%' } : { start: 'top 82%' }),
            once: true,
            onEnter: () => tl.play(),
          });
        }

        return () => {
          this.el.style.clipPath = '';
          clip.remove();
        };
      });
    });
  }
}
