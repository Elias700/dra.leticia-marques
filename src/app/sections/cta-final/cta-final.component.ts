import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  OrganicMaskDirective,
  RevealDirective,
  SkinGlowDirective,
  SplitTextDirective,
} from '../../core/animations';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { DOCTOR_ID_LINE, SOCIAL } from '../../core/data/site-content';
import { BotanicalComponent } from '../../shared/botanical/botanical.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { LocationSelectorComponent } from '../../shared/location-selector/location-selector.component';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/** CTA final (oliva): assinatura grande, foto da Drª., WhatsApp grande e Instagram (se houver). */
@Component({
  selector: 'app-cta-final',
  imports: [
    NgOptimizedImage,
    OrganicMaskDirective,
    SkinGlowDirective,
    SplitTextDirective,
    RevealDirective,
    BotanicalComponent,
    IconComponent,
    LocationSelectorComponent,
    WhatsappButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './cta-final.component.html',
  styleUrl: './cta-final.component.scss',
})
export class CtaFinalComponent {
  protected readonly withSelector = inject(WhatsappService).hasPerLocationNumbers;
  protected readonly social = SOCIAL;
  protected readonly idLine = DOCTOR_ID_LINE;
}
