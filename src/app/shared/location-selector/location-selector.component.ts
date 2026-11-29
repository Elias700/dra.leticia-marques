import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { LOCATIONS } from '../../core/data/locations';
import { IconComponent } from '../icon/icon.component';

/**
 * Mini-seletor de clínica para o WhatsApp ("Fátima · Aldeota · Dionísio Torres").
 * Lista de links (navegável por Tab; setas ↑↓ também funcionam).
 */
@Component({
  selector: 'app-location-selector',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p class="ls__title" [id]="headingId()">{{ heading() }}</p>
    <ul class="ls__list" role="list" [attr.aria-labelledby]="headingId()" (keydown)="onKey($event)">
      @for (loc of locations; track loc.id) {
        <li>
          <a
            class="ls__item"
            [href]="wa.forLocation(loc.id)"
            target="_blank"
            rel="noopener"
            [attr.data-cta]="'whatsapp-' + loc.id"
            [attr.aria-label]="'Agendar na ' + loc.clinic + ', ' + loc.district + ', pelo WhatsApp (abre em nova aba)'"
            (click)="picked.emit()"
          >
            <span class="ls__district">{{ loc.district }}</span>
            <span class="ls__clinic">{{ loc.clinic }}</span>
            <app-icon name="arrow-up-right" [size]="18" />
          </a>
        </li>
      }
    </ul>
  `,
  styles: `
    :host {
      display: block;
    }
    .ls__title {
      font-family: var(--font-serif);
      font-size: 1.375rem;
      color: var(--color-heading);
      margin-bottom: 0.5rem;
    }
    .ls__list {
      display: grid;
      gap: 0.25rem;
    }
    .ls__item {
      display: grid;
      grid-template-columns: 1fr auto;
      grid-template-rows: auto auto;
      column-gap: 1rem;
      align-items: center;
      min-height: 56px;
      padding: 0.6rem 0.9rem;
      border-radius: var(--radius-s);
      text-decoration: none;
      color: var(--color-text);
      transition: background var(--dur-s) var(--ease-out);
    }
    .ls__item:hover,
    .ls__item:focus-visible {
      background: var(--color-bg);
    }
    .ls__district {
      font-weight: 500;
      color: var(--color-heading);
    }
    .ls__clinic {
      grid-row: 2;
      font-size: 1rem;
    }
    app-icon {
      grid-row: 1 / span 2;
      grid-column: 2;
      color: var(--color-accent-text);
    }
  `,
})
export class LocationSelectorComponent {
  protected readonly wa = inject(WhatsappService);
  protected readonly locations = LOCATIONS;

  readonly heading = input('Em qual clínica?');
  readonly headingId = input('ls-title');
  readonly picked = output<void>();

  protected onKey(event: KeyboardEvent): void {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const links = Array.from((event.currentTarget as HTMLElement).querySelectorAll<HTMLAnchorElement>('a'));
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    const next = event.key === 'ArrowDown' ? (i + 1) % links.length : (i - 1 + links.length) % links.length;
    links[next]?.focus();
    event.preventDefault();
  }
}
