import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  OrganicMaskDirective,
  ParallaxDirective,
  RevealDirective,
  SkinGlowDirective,
  SplitTextDirective,
} from '../../core/animations';
import { DOCTOR, DOCTOR_ID_LINE } from '../../core/data/site-content';
import { BotanicalComponent } from '../../shared/botanical/botanical.component';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/** "Vem conhecer quem vai cuidar da sua pele e da sua autoestima." — Sobre a Drª. */
@Component({
  selector: 'app-about',
  imports: [
    NgOptimizedImage,
    OrganicMaskDirective,
    SkinGlowDirective,
    ParallaxDirective,
    SplitTextDirective,
    RevealDirective,
    BotanicalComponent,
    WhatsappButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  protected readonly doctor = DOCTOR;
  protected readonly idLine = DOCTOR_ID_LINE;

  protected readonly pillars = [
    // TODO: revisão da Drª.
    {
      title: 'Pele saudável',
      text: 'O ponto de partida é a saúde da pele. A estética vem como consequência de um cuidado bem indicado.',
    },
    {
      title: 'Naturalidade',
      text: 'Respeito aos seus traços e à sua história. O objetivo é que você continue se reconhecendo.',
    },
    {
      title: 'Escuta',
      text: 'Tempo para entender o que incomoda, o que é importante para você e o que faz sentido no seu momento.',
    },
  ] as const;
}
