import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../core/animations';
import { TESTIMONIALS } from '../../core/data/testimonials';

/** Depoimentos — só renderizado quando TESTIMONIALS.enabled = true e houver textos reais. */
@Component({
  selector: 'app-testimonials',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="depoimentos" class="testimonials" aria-labelledby="testimonials-title">
      <div class="container">
        <h2 id="testimonials-title" class="testimonials__title">Quem já passou por <span class="accent-italic">aqui</span></h2>
        <ul role="list" class="testimonials__list" appReveal="children">
          @for (t of items; track $index) {
            <li>
              <figure>
                <blockquote>
                  <p>{{ t.text }}</p>
                </blockquote>
                <figcaption>{{ t.author }}</figcaption>
              </figure>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    @use 'mixins' as *;
    :host {
      display: block;
    }
    .testimonials {
      padding-block: var(--section-y);
      background: var(--color-bg);
    }
    .testimonials__title {
      font-size: var(--fs-h2);
      line-height: 1;
      margin-bottom: var(--space-l);
    }
    .testimonials__list {
      display: grid;
      gap: 1.25rem;
      @include mq('lg') {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
    figure {
      margin: 0;
      padding: 2rem;
      border-radius: var(--radius-organic);
      background: var(--color-white);
      border: 1px solid var(--color-gold-line);
    }
    blockquote {
      margin: 0;
      font-family: var(--font-serif);
      font-size: 1.5rem;
      line-height: 1.3;
      color: var(--color-heading);
    }
    figcaption {
      margin-top: 1rem;
      font-weight: 500;
    }
  `,
})
export class TestimonialsComponent {
  protected readonly items = TESTIMONIALS.items;
}
