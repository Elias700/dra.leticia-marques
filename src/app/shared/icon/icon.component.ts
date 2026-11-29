import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName =
  | 'whatsapp'
  | 'instagram'
  | 'arrow-right'
  | 'arrow-up-right'
  | 'arrow-down'
  | 'map-pin'
  | 'clock'
  | 'plus'
  | 'close'
  | 'menu'
  | 'route'
  | 'map';

/** Ícones SVG inline, nítidos (tamanho inteiro em px, currentColor). */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[style.--icon-size.px]': 'size()' },
  template: `
    @switch (name()) {
      @case ('whatsapp') {
        <svg viewBox="0 0 24 24" fill="currentColor" [attr.width]="size()" [attr.height]="size()" focusable="false">
          <path
            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"
          />
        </svg>
      }
      @default {
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          [attr.width]="size()"
          [attr.height]="size()"
          focusable="false"
        >
          @switch (name()) {
            @case ('instagram') {
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
            }
            @case ('arrow-right') {
              <path d="M4 12h15M13 6l6 6-6 6" />
            }
            @case ('arrow-up-right') {
              <path d="M7 17 17 7M8 7h9v9" />
            }
            @case ('arrow-down') {
              <path d="M12 4v15M6 13l6 6 6-6" />
            }
            @case ('map-pin') {
              <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
              <circle cx="12" cy="9.5" r="2.5" />
            }
            @case ('clock') {
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            }
            @case ('plus') {
              <path d="M12 5v14M5 12h14" />
            }
            @case ('close') {
              <path d="M6 6l12 12M18 6 6 18" />
            }
            @case ('menu') {
              <path d="M4 8h16M4 16h16" />
            }
            @case ('route') {
              <circle cx="6" cy="19" r="2.2" />
              <circle cx="18" cy="5" r="2.2" />
              <path d="M8.2 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.8" />
            }
            @case ('map') {
              <path d="M9 4 3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5L9 4Z" />
              <path d="M9 4v13.5M15 6.5V20" />
            }
          }
        </svg>
      }
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      flex: none;
      width: var(--icon-size);
      height: var(--icon-size);
      line-height: 0;
    }
    svg {
      width: 100%;
      height: 100%;
    }
  `,
})
export class IconComponent {
  readonly name = input.required<IconName>();
  /** Tamanho em px inteiros (nitidez em DPR 2/3). */
  readonly size = input(20);
}
