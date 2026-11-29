import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DrawSvgDirective } from '../../core/animations';

export type BotanicalVariant = 'branch' | 'sprig' | 'corner' | 'lips' | 'collagen' | 'strand' | 'leaf';

/**
 * Ornamentos em linha fina dourada (decorativos, aria-hidden), desenhados no scroll.
 * Traço autoral e minimalista — não reproduz nenhum elemento do site de referência.
 */
@Component({
  selector: 'app-botanical',
  imports: [DrawSvgDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    @switch (variant()) {
      @case ('branch') {
        <svg class="botanical" viewBox="0 0 120 360" [appDrawSvg]="draw()" focusable="false">
          <path d="M62 358C58 290 70 220 60 150 54 100 62 52 74 4" />
          <path d="M61 310c-30-6-52-30-58-62 28 6 52 28 58 62Z" />
          <path d="M63 262c27-11 47-35 51-66-27 9-47 33-51 66Z" />
          <path d="M59 210c-26-7-44-28-48-54 24 5 43 24 48 54Z" />
          <path d="M62 164c22-9 37-28 41-52-22 7-37 26-41 52Z" />
          <path d="M60 118c-18-6-30-20-33-38 16 4 29 17 33 38Z" />
          <path d="M66 74c15-7 25-20 28-36-15 5-25 17-28 36Z" />
          <circle cx="74" cy="6" r="2.4" />
        </svg>
      }
      @case ('sprig') {
        <svg class="botanical" viewBox="0 0 320 40" [appDrawSvg]="draw()" focusable="false">
          <path d="M4 20h126M190 20h126" />
          <path d="M160 34c-4-9-4-19 0-28 4 9 4 19 0 28Z" />
          <path d="M156 24c-9 0-17-4-22-11 9 0 17 4 22 11Z" />
          <path d="M164 24c9 0 17-4 22-11-9 0-17 4-22 11Z" />
        </svg>
      }
      @case ('corner') {
        <svg class="botanical" viewBox="0 0 160 160" [appDrawSvg]="draw()" focusable="false">
          <path d="M4 156V60C4 29 29 4 60 4h96" />
          <path d="M18 120c14-4 22-14 24-28-14 4-22 14-24 28Z" />
          <path d="M40 22c4 14 14 22 28 24-4-14-14-22-28-24Z" />
        </svg>
      }
      @case ('lips') {
        <svg class="botanical" viewBox="0 0 200 110" [appDrawSvg]="draw()" focusable="false">
          <path d="M8 55C34 40 58 22 82 30c8 3 13 8 18 8s10-5 18-8c24-8 48 10 74 25" />
          <path d="M8 55c32 8 52 37 92 39 40-2 60-31 92-39" />
          <path d="M8 55c42 4 66 6 92 6s50-2 92-6" />
        </svg>
      }
      @case ('collagen') {
        <svg class="botanical" viewBox="0 0 200 120" [appDrawSvg]="draw()" focusable="false">
          <path d="M5 60c30-44 60-44 95 0s65 44 95 0" />
          <path d="M5 60c30 44 60 44 95 0s65-44 95 0" />
          <path d="M5 40c40-18 70 2 95 20s58 34 95 18" />
          <circle cx="52" cy="60" r="2" />
          <circle cx="100" cy="60" r="2" />
          <circle cx="148" cy="60" r="2" />
        </svg>
      }
      @case ('strand') {
        <svg class="botanical" viewBox="0 0 160 230" [appDrawSvg]="draw()" focusable="false">
          <path d="M58 4C38 62 92 110 62 172c-14 30-4 46 14 52" />
          <path d="M80 4C62 74 118 122 88 186c-10 22-2 34 12 38" />
          <path d="M102 4c-10 58 34 104 12 170-6 18 0 30 12 36" />
          <path d="M36 14c-8 50 22 84 8 140" />
        </svg>
      }
      @case ('leaf') {
        <svg class="botanical" viewBox="0 0 80 140" [appDrawSvg]="draw()" focusable="false">
          <path d="M40 136C40 96 40 50 40 6" />
          <path d="M40 6C70 34 74 92 40 122 6 92 10 34 40 6Z" />
          <path d="M40 60l-16-14M40 80l18-16M40 100l-16-12" />
        </svg>
      }
    }
  `,
  styles: `
    :host {
      display: block;
      line-height: 0;
      pointer-events: none;
    }
    svg {
      width: 100%;
      height: auto;
      overflow: visible;
    }
  `,
})
export class BotanicalComponent {
  readonly variant = input.required<BotanicalVariant>();
  readonly draw = input<'once' | 'scrub'>('once');
}
