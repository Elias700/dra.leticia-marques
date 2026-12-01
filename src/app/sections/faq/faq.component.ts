import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective, SplitTextDirective } from '../../core/animations';
import { FAQ } from '../../core/data/faq';
import { BotanicalComponent } from '../../shared/botanical/botanical.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/**
 * Dúvidas frequentes: acordeão com <details>/<summary> (acessível por teclado e leitor de tela);
 * as respostas ficam no HTML mesmo fechadas (SEO) e alimentam o schema FAQPage.
 */
@Component({
  selector: 'app-faq',
  imports: [RevealDirective, SplitTextDirective, IconComponent, BotanicalComponent, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="duvidas" class="faq" aria-labelledby="faq-title">
      <div class="faq__grid container">
        <div class="faq__aside">
          <h2 id="faq-title" class="faq__title" appSplitText="lines">
            Dúvidas <span class="accent-italic">frequentes</span>
          </h2>
          <p class="faq__more">Ficou com outra dúvida? A conversa pode começar pelo WhatsApp.</p>
          <app-whatsapp-button variant="outline" cta="duvidas" label="Tirar uma dúvida" />
          <app-botanical class="faq__leaf" variant="leaf" />
        </div>

        <div class="faq__list" appReveal="children" [revealStagger]="0.06">
          @for (item of faq; track item.id) {
            <details class="qa" [attr.name]="'faq'">
              <summary class="qa__q">
                <span>{{ item.question }}</span>
                <app-icon class="qa__icon" name="plus" [size]="22" />
              </summary>
              <div class="qa__a">
                <p>{{ item.answer }}</p>
              </div>
            </details>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    @use 'mixins' as *;
    :host {
      display: block;
    }
    .faq {
      padding-block: var(--section-y);
      background: var(--color-white);
    }
    .faq__grid {
      display: grid;
      gap: var(--space-l);
      @include mq('lg') {
        grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
        align-items: start;
      }
    }
    .faq__aside {
      @include mq('lg') {
        position: sticky;
        top: calc(var(--header-h) + 3rem);
      }
    }
    .faq__title {
      font-size: var(--fs-h2);
      line-height: 0.98;
    }
    .faq__more {
      margin: var(--space-m) 0 1rem;
      max-width: 32ch;
    }
    .faq__leaf {
      width: 70px;
      margin-top: var(--space-m);
      display: none;
      @include mq('lg') {
        display: block;
      }
    }
    .qa {
      border-top: 1px solid var(--color-gold-line);
      &:last-child {
        border-bottom: 1px solid var(--color-gold-line);
      }
      &::details-content {
        block-size: 0;
        overflow: hidden;
        transition:
          block-size var(--dur-m) var(--ease-out),
          content-visibility var(--dur-m) allow-discrete;
      }
      &[open]::details-content {
        block-size: auto;
      }
    }
    @supports (interpolate-size: allow-keywords) {
      .faq {
        interpolate-size: allow-keywords;
      }
    }
    .qa__q {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
      min-height: 64px;
      padding-block: 1.25rem;
      cursor: pointer;
      list-style: none;
      font-family: var(--font-serif);
      font-size: clamp(1.4rem, 1.15rem + 0.9vw, 1.9rem);
      line-height: 1.2;
      color: var(--color-heading);
      &::-webkit-details-marker {
        display: none;
      }
      > span {
        transition: transform var(--dur-s) var(--ease-out), color var(--dur-s);
      }
    }
    /* Hover: painel suave na cor de fundo, texto avança levemente e o ícone ganha preenchimento oliva. */
    .qa__q {
      margin-inline: -1rem;
      padding-inline: 1rem;
      border-radius: var(--radius-s);
      transition: background var(--dur-s) var(--ease-out);
      &:focus-visible {
        outline: 2px solid var(--color-heading);
        outline-offset: 2px;
      }
    }
    @media (hover: hover) {
      .qa__q:hover {
        background: var(--color-bg);
        > span {
          transform: translateX(0.35rem);
        }
        .qa__icon {
          background: var(--color-heading);
          border-color: var(--color-heading);
          color: var(--color-white);
        }
      }
    }
    .qa[open] .qa__q > span {
      color: var(--color-accent-text);
    }
    .qa__icon {
      flex: none;
      display: grid;
      place-items: center;
      width: 44px !important;
      height: 44px !important;
      border-radius: 50%;
      border: 1px solid var(--color-gold-line);
      color: var(--color-heading);
      transition:
        transform var(--dur-m) var(--ease-out),
        background var(--dur-s),
        border-color var(--dur-s),
        color var(--dur-s);
      ::ng-deep svg {
        width: 22px;
        height: 22px;
      }
    }
    .qa[open] .qa__icon {
      transform: rotate(45deg);
      background: var(--color-bg);
    }
    .qa__a {
      padding: 0 3.5rem 1.75rem 0;
      max-width: 62ch;
    }
  `,
})
export class FaqComponent {
  protected readonly faq = FAQ;
}
