import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { OrganicMaskDirective, RevealDirective, SplitTextDirective } from '../../core/animations';
import { CONSULTATION_NOTE, CONFIRMED_TREATMENTS } from '../../core/data/treatments';
import { BotanicalComponent, BotanicalVariant } from '../../shared/botanical/botanical.component';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';
import { WhatsappContext } from '../../core/contact/whatsapp.service';

/**
 * Tratamentos em destaque: lista interativa (hover/foco no nome troca o visual ao lado, no desktop)
 * + destaque próprio para os tratamentos capilares.
 * Textos informativos, nomes genéricos, sem promessas. TODO: revisão da Drª.
 */
@Component({
  selector: 'app-treatments',
  imports: [RevealDirective, SplitTextDirective, OrganicMaskDirective, BotanicalComponent, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './treatments.component.html',
  styleUrl: './treatments.component.scss',
})
export class TreatmentsComponent {
  protected readonly note = CONSULTATION_NOTE;
  /** Destaques: preenchimento labial e bioestimulador (o capilar tem bloco próprio). */
  protected readonly featured = CONFIRMED_TREATMENTS.filter((t) => t.id !== 'tratamentos-capilares').map((t) => ({
    ...t,
    art: (t.id === 'preenchimento-labial' ? 'lips' : 'collagen') as BotanicalVariant,
  }));
  protected readonly hair = CONFIRMED_TREATMENTS.find((t) => t.id === 'tratamentos-capilares');
  protected readonly hairContext: WhatsappContext = { kind: 'message', key: 'hair' };
  protected readonly facialContext: WhatsappContext = { kind: 'message', key: 'facial' };

  protected readonly active = signal(0);

  protected pad(n: number): string {
    return String(n).padStart(2, '0');
  }
}
