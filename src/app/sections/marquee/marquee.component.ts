import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MarqueeDirective } from '../../core/animations';
import { MARQUEE_WORDS } from '../../core/data/site-content';

/** Faixa tipográfica (dourado sobre oliva, texto grande) que reage à velocidade do scroll. */
@Component({
  selector: 'app-marquee',
  imports: [MarqueeDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="marquee on-dark" appMarquee>
      <p class="visually-hidden">{{ words.join(' · ') }}</p>
      <div class="marquee__track" data-marquee-track aria-hidden="true">
        @for (copy of [0, 1]; track copy) {
          <div class="marquee__group">
            @for (w of words; track w; let odd = $odd) {
              <span class="marquee__word" [class.is-italic]="odd">{{ w }}</span>
              <span class="marquee__dot">·</span>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: `
    @use 'mixins' as *;
    :host {
      display: block;
    }
    .marquee {
      @include dark-texture;
      overflow: hidden;
      padding-block: clamp(2rem, 4vw, 3.5rem);
      border-block: 1px solid var(--color-gold-soft);
    }
    .marquee__track {
      display: flex;
      width: max-content;
      will-change: transform;
    }
    .marquee__group {
      display: flex;
      align-items: center;
      flex: none;
    }
    .marquee__word,
    .marquee__dot {
      font-family: var(--font-serif);
      font-size: clamp(3rem, 1.6rem + 6vw, 7.5rem);
      line-height: 1.05;
      white-space: nowrap;
      color: var(--color-gold);
      padding-inline: 0.35em;
    }
    .marquee__word.is-italic {
      font-style: italic;
      color: var(--color-white);
    }
    .marquee__dot {
      padding-inline: 0.1em;
    }
  `,
})
export class MarqueeComponent {
  protected readonly words = MARQUEE_WORDS;
}
