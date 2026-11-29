import { Directive, ElementRef, inject, input, signal } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animationHost } from './animation-host';
import { DESKTOP_QUERY } from './scroll-animation.service';

/**
 * Scroll horizontal com pin (clone A15): no desktop, a trilha [data-h-track] desliza
 * enquanto a seção fica presa. No mobile e com movimento reduzido, os painéis ficam em coluna.
 *
 * Expõe `index()` (painel atual, 0-based) e escreve `--h-progress` (0–1) no host.
 * Diretivas filhas podem aguardar `ready` para usar `containerAnimation`.
 */
@Directive({
  selector: '[appHorizontalScroll]',
  exportAs: 'appHorizontalScroll',
  host: { '[attr.data-anim]': '"horizontal"' },
})
export class HorizontalScrollDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** Número de painéis (para o índice). */
  readonly panels = input(3);
  /** Altura máxima do pin em % da viewport (AGENTS: até ~250%). */
  readonly maxPinPercent = input(250);

  readonly index = signal(0);
  readonly active = signal(false);
  /** ScrollTrigger do pin (desktop) — usado para calcular âncoras de painéis. */
  trigger: ScrollTrigger | null = null;

  /** Posição de rolagem que mostra o painel `i` (null se não houver horizontal ativo). */
  scrollPositionFor(i: number): number | null {
    const st = this.trigger;
    if (!st) return null;
    const n = Math.max(1, this.panels() - 1);
    return st.start + ((st.end - st.start) * i) / n;
  }

  private resolveReady!: (value: { readonly tween: gsap.core.Tween } | null) => void;
  /** Tween horizontal (desktop) embrulhado (tweens são "thenables") ou null (layout vertical). */
  readonly ready: Promise<{ readonly tween: gsap.core.Tween } | null> = new Promise((r) => (this.resolveReady = r));

  constructor() {
    animationHost(this.el, ({ anim }) => {
      const track = this.el.querySelector<HTMLElement>('[data-h-track]');
      if (!track || !anim.isDesktop) {
        this.resolveReady(null);
        return;
      }

      const mm = gsap.matchMedia();
      mm.add(DESKTOP_QUERY, () => {
        // O layout em linha só existe com esta classe (sem JS / movimento reduzido = painéis empilhados).
        this.el.classList.add('is-horizontal');
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        // Limita o comprimento do pin; o scrub compensa a distância.
        const pinLength = () => Math.min(distance(), (window.innerHeight * this.maxPinPercent()) / 100);

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: this.el,
            start: 'top top',
            end: () => `+=${pinLength()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onToggle: (self) => this.active.set(self.isActive),
            onUpdate: (self) => {
              this.el.style.setProperty('--h-progress', self.progress.toFixed(4));
              const i = Math.min(this.panels() - 1, Math.round(self.progress * (this.panels() - 1)));
              if (i !== this.index()) this.index.set(i);
            },
          },
        });
        this.trigger = tween.scrollTrigger ?? null;
        this.resolveReady({ tween });
        anim.markLayoutDirty();
        return () => {
          this.trigger = null;
          this.el.classList.remove('is-horizontal');
          this.el.style.removeProperty('--h-progress');
          ScrollTrigger.refresh();
        };
      });
    });
  }
}
