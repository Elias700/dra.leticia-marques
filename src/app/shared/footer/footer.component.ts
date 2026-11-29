import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollAnimationService } from '../../core/animations';
import { animationHost } from '../../core/animations/animation-host';
import { DESKTOP_QUERY } from '../../core/animations/scroll-animation.service';
import { LOCATIONS } from '../../core/data/locations';
import { DOCTOR, DOCTOR_ID_LINE, NAV_LINKS, SOCIAL } from '../../core/data/site-content';
import { IconComponent } from '../icon/icon.component';
import { PrivacyService } from '../privacy/privacy.service';
import { WhatsappButtonComponent } from '../whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'app-footer',
  imports: [NgOptimizedImage, IconComponent, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  private readonly anim = inject(ScrollAnimationService);
  protected readonly privacy = inject(PrivacyService);
  protected readonly doctor = DOCTOR;
  protected readonly idLine = DOCTOR_ID_LINE;
  protected readonly locations = LOCATIONS;
  protected readonly links = NAV_LINKS;
  protected readonly social = SOCIAL;
  protected readonly year = new Date().getFullYear();

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    // "Cortina" (clone A20): o CTA final encolhe enquanto o rodapé cresce.
    animationHost(el, () => {
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_QUERY, () => {
        const cta = document.getElementById('agendar');
        const inner = el.querySelector('.footer__inner');
        if (!cta || !inner) return;
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: 0.5 } })
          .fromTo(cta, { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: 'inset(0% 3% 6% 3% round 48px)', ease: 'none' }, 0)
          .fromTo(inner, { opacity: 0.4, scale: 0.94, y: 40 }, { opacity: 1, scale: 1, y: 0, ease: 'none' }, 0);
      });
    });
  }

  protected go(event: Event, id: string): void {
    event.preventDefault();
    this.anim.scrollToId(id);
  }
}
