import { Directive, ElementRef, inject, input } from '@angular/core';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { animationHost, enterTrigger } from './animation-host';
import { HorizontalScrollDirective } from './horizontal-scroll.directive';

export type SplitMode = 'lines' | 'words' | 'chars';
export type SplitTrigger = 'scroll' | 'intro';

/**
 * Reveal de texto (clone A6/A7):
 * - lines: linhas sobem por trás de uma máscara;
 * - words: palavras sobem com fade;
 * - chars: letras giram em Y e sobem (títulos de impacto).
 * O texto original continua acessível (SplitText aplica aria-label/aria-hidden).
 */
@Directive({
  selector: '[appSplitText]',
  host: { '[attr.data-anim]': '"split"' },
})
export class SplitTextDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly horizontal = inject(HorizontalScrollDirective, { optional: true });

  readonly appSplitText = input<SplitMode | ''>('lines');
  /** 'intro': anima junto com a abertura da intro (só se ela rodar nesta visita). */
  readonly splitTrigger = input<SplitTrigger>('scroll');
  readonly splitDelay = input(0);

  constructor() {
    animationHost(this.el, async ({ anim, add }) => {
      const trigger = this.splitTrigger();
      if (trigger === 'intro') {
        // Sem intro nesta visita: o texto já está na tela (SSR), não escondemos para evitar "piscar".
        if (!anim.introWillPlay) return;
      }
      const container = this.horizontal ? ((await this.horizontal.ready)?.tween ?? null) : null;

      add(() => {
        const mode = this.appSplitText() || 'lines';
        // aria-label só é permitido em títulos/elementos com role. Nos demais (ex.: <p>), o texto
        // dividido fica aria-hidden e uma cópia visualmente oculta é lida pelos leitores de tela.
        const labelAllowed = /^H[1-6]$/.test(this.el.tagName) || this.el.hasAttribute('role');
        let srCopy: HTMLElement | null = null;
        if (!labelAllowed) {
          srCopy = document.createElement('span');
          srCopy.className = 'visually-hidden';
          srCopy.textContent = (this.el.textContent ?? '').replace(/\s+/g, ' ').trim();
          this.el.insertAdjacentElement('afterend', srCopy);
        }
        const split = SplitText.create(this.el, {
          aria: labelAllowed ? 'auto' : 'hidden',
          type: mode === 'chars' ? 'words,chars' : mode === 'words' ? 'words' : 'lines',
          mask: mode === 'lines' ? 'lines' : undefined,
          linesClass: 'split-line',
          wordsClass: 'split-word',
          charsClass: 'split-char',
          autoSplit: mode === 'lines',
          onSplit: (self) => {
            const vars = this.vars(mode);
            if (trigger === 'intro') {
              const tl = gsap.from(mode === 'chars' ? self.chars : mode === 'words' ? self.words : self.lines, {
                ...vars,
                paused: true,
              });
              anim.introReveal.then(() => tl.delay(0.15 + this.splitDelay()).play());
              return tl;
            }
            return gsap.from(mode === 'chars' ? self.chars : mode === 'words' ? self.words : self.lines, {
              ...vars,
              delay: this.splitDelay(),
              scrollTrigger: enterTrigger(this.el, container),
            });
          },
        });
        return () => {
          split.revert();
          srCopy?.remove();
        };
      });
    });
  }

  private vars(mode: SplitMode): gsap.TweenVars {
    switch (mode) {
      case 'chars':
        return {
          opacity: 0,
          yPercent: 50,
          rotateY: 70,
          transformOrigin: '50% 100%',
          duration: 0.8,
          ease: 'expo.out',
          stagger: 0.022,
        };
      case 'words':
        return { opacity: 0, yPercent: 60, duration: 0.7, ease: 'expo.out', stagger: 0.04 };
      default:
        return { yPercent: 110, duration: 0.8, ease: 'expo.out', stagger: 0.08 };
    }
  }
}
