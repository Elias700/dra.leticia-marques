import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { MagneticDirective } from '../../core/animations';
import { WhatsappContext, WhatsappService } from '../../core/contact/whatsapp.service';
import { IconComponent } from '../icon/icon.component';

export type WaVariant = 'primary' | 'outline' | 'outline-light';
export type WaSize = 'sm' | 'md' | 'lg';

/**
 * Botão de WhatsApp nítido (SVG inline), com preenchimento animado e efeito magnético (desktop).
 * O link vem sempre do WhatsappService.
 */
@Component({
  selector: 'app-whatsapp-button',
  imports: [IconComponent, MagneticDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      class="wa"
      [class]="'wa wa--' + variant() + ' wa--' + size()"
      [href]="href()"
      target="_blank"
      rel="noopener"
      [attr.aria-label]="ariaLabel()"
      [attr.data-cta]="'whatsapp-' + cta()"
      [appMagnetic]="size() === 'sm' ? 6 : 12"
    >
      <span class="wa__fill" aria-hidden="true"></span>
      <span class="wa__inner" data-magnetic-inner>
        <app-icon name="whatsapp" [size]="size() === 'lg' ? 22 : 20" />
        <span class="wa__label">{{ label() }}</span>
      </span>
    </a>
  `,
  styleUrl: './whatsapp-button.component.scss',
})
export class WhatsappButtonComponent {
  private readonly wa = inject(WhatsappService);

  readonly context = input<WhatsappContext>({ kind: 'message', key: 'default' });
  readonly label = input('Agendar consulta');
  /** Texto extra para leitores de tela (ex.: nome da clínica). */
  readonly srContext = input('');
  readonly variant = input<WaVariant>('primary');
  readonly size = input<WaSize>('md');
  /** Identificador para data-cta="whatsapp-<cta>". */
  readonly cta = input('geral');

  protected readonly href = computed(() => this.wa.link(this.context()));
  protected readonly ariaLabel = computed(() =>
    [this.label(), this.srContext(), 'pelo WhatsApp (abre em nova aba)'].filter(Boolean).join(' '),
  );
}
