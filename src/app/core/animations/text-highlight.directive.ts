import { Directive, ElementRef, inject, input } from '@angular/core';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { animationHost } from './animation-host';

/**
 * Manifesto: as palavras "acendem" conforme o scroll (scrub de opacidade por palavra).
 * Sem JS / movimento reduzido: texto todo aceso.
 */
@Directive({
  selector: '[appTextHighlight]',
  host: { '[attr.data-anim]': '"highlight"' },
})
export class TextHighlightDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** Opacidade das palavras ainda "apagadas". */
  readonly appTextHighlight = input<number | ''>(0.22);

  constructor() {
    animationHost(this.el, () => {
      const split = SplitText.create(this.el, {
        type: 'words',
        wordsClass: 'split-word',
        autoSplit: true,
        onSplit: (self) =>
          gsap.fromTo(
            self.words,
            { opacity: Number(this.appTextHighlight()) || 0.22 },
            {
              opacity: 1,
              ease: 'none',
              stagger: 0.1,
              scrollTrigger: { trigger: this.el, start: 'top 78%', end: 'bottom 45%', scrub: 0.4 },
            },
          ),
      });
      return () => split.revert();
    });
  }
}
