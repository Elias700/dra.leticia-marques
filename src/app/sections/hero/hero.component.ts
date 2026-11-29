import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  OrganicMaskDirective,
  ParallaxDirective,
  ScrollAnimationService,
  SkinGlowDirective,
  SplitTextDirective,
} from '../../core/animations';
import { DOCTOR_ID_LINE } from '../../core/data/site-content';
import { BotanicalComponent } from '../../shared/botanical/botanical.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'app-hero',
  imports: [
    NgOptimizedImage,
    OrganicMaskDirective,
    SkinGlowDirective,
    ParallaxDirective,
    SplitTextDirective,
    BotanicalComponent,
    IconComponent,
    WhatsappButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  private readonly anim = inject(ScrollAnimationService);
  protected readonly idLine = DOCTOR_ID_LINE;

  protected go(event: Event, id: string): void {
    event.preventDefault();
    this.anim.scrollToId(id);
  }
}
