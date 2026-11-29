import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import {
  HorizontalScrollDirective,
  OrganicMaskDirective,
  RevealDirective,
  ScrollAnimationService,
  SkinGlowDirective,
  SplitTextDirective,
} from '../../core/animations';
import { WhatsappContext } from '../../core/contact/whatsapp.service';
import { AREAS, Area, confirmedTreatments } from '../../core/data/treatments';
import { BotanicalComponent, BotanicalVariant } from '../../shared/botanical/botanical.component';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/**
 * Facial · Corporal · Capilar — seção-assinatura.
 * Desktop: scroll horizontal com pin (um painel por área). Celular: painéis em sequência com reveal.
 */
@Component({
  selector: 'app-areas',
  imports: [
    NgOptimizedImage,
    HorizontalScrollDirective,
    OrganicMaskDirective,
    SkinGlowDirective,
    SplitTextDirective,
    RevealDirective,
    BotanicalComponent,
    WhatsappButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './areas.component.html',
  styleUrl: './areas.component.scss',
})
export class AreasComponent {
  private readonly anim = inject(ScrollAnimationService);
  private readonly horizontal = viewChild.required(HorizontalScrollDirective);

  protected readonly areas = AREAS.map((area) => ({
    ...area,
    visible: confirmedTreatments(area),
    context: { kind: 'message', key: area.message } as WhatsappContext,
    art: ARTS[area.id],
  }));

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const offs = AREAS.map((a, i) => this.anim.registerAnchor(a.id, () => this.horizontal().scrollPositionFor(i)));
      destroyRef.onDestroy(() => offs.forEach((off) => off()));
    });
  }

  protected pad(n: number): string {
    return String(n).padStart(2, '0');
  }
}

const ARTS: Record<Area['id'], BotanicalVariant> = {
  facial: 'lips',
  corporal: 'collagen',
  capilar: 'strand',
};
