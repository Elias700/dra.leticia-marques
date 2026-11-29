import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { gsap } from 'gsap';
import {
  INTRO_PENDING_CLASS,
  INTRO_STORAGE_KEY,
  ScrollAnimationService,
} from '../../core/animations/scroll-animation.service';

/**
 * Intro (≤ 1s, uma vez por sessão): a logo surge sobre o off-white e uma máscara orgânica
 * se abre revelando o hero (adaptação do preloader em arco do clone, A1).
 *
 * - Só aparece se o script inline do index.html marcou <html class="intro-pending">
 *   (1ª visita da sessão e sem prefers-reduced-motion). Sem JS, nunca aparece.
 * - O hero é renderizado por baixo desde o início, então o LCP não é atrasado.
 * - Failsafe em CSS esconde a intro após 3s caso o JS falhe.
 */
@Component({
  selector: 'app-intro',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <div class="intro">
      <svg class="intro__veil" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <mask id="intro-hole" maskUnits="userSpaceOnUse" x="-50" y="-50" width="200" height="200">
            <rect x="-50" y="-50" width="200" height="200" fill="#fff" />
            <path
              #hole
              fill="#000"
              transform="translate(50 50) scale(0.001) translate(-50 -50)"
              d="M52,20 C66,19 79,28 81,43 C83,57 77,70 66,77 C56,84 40,82 30,74 C21,66 19,51 24,39 C28,28 39,21 52,20 Z"
            />
          </mask>
        </defs>
        <rect x="-50" y="-50" width="200" height="200" fill="#F2E6D8" mask="url(#intro-hole)" />
      </svg>
      <img #logo class="intro__logo" src="/img/logo-480.webp" width="240" height="118" alt="" decoding="async" />
    </div>
  `,
})
export class IntroComponent {
  private readonly doc = inject(DOCUMENT);
  private readonly zone = inject(NgZone);
  private readonly anim = inject(ScrollAnimationService);
  private readonly hole = viewChild.required<ElementRef<SVGPathElement>>('hole');
  private readonly logo = viewChild.required<ElementRef<HTMLImageElement>>('logo');

  constructor() {
    afterNextRender(() => {
      const root = this.doc.documentElement;
      this.anim.init();
      if (!root.classList.contains(INTRO_PENDING_CLASS)) return;

      const finish = () => {
        root.classList.remove(INTRO_PENDING_CLASS);
        try {
          sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
        } catch {
          /* armazenamento indisponível: tudo bem */
        }
      };

      if (this.anim.reducedMotion) {
        this.anim.markIntroReveal();
        finish();
        return;
      }

      this.zone.runOutsideAngular(() => {
        const hole = this.hole().nativeElement;
        const logo = this.logo().nativeElement;
        const state = { s: 0.001 };
        const apply = () =>
          hole.setAttribute('transform', `translate(50 50) scale(${state.s}) translate(-50 -50)`);

        gsap
          .timeline({ onComplete: finish })
          .fromTo(logo, { opacity: 0, y: 10, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'expo.out' })
          .add(() => this.anim.markIntroReveal(), 0.36)
          .to(logo, { opacity: 0, y: -8, duration: 0.28, ease: 'brandIn' }, 0.4)
          .to(state, { s: 3.4, duration: 0.62, ease: 'diveIn', onUpdate: apply }, 0.36);
      });
    });
  }
}
