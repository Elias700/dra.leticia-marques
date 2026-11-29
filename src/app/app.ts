import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { HydrationGateService } from './core/hydration/hydration-gate.service';
import { SeoService } from './core/seo/seo.service';
import { TESTIMONIALS } from './core/data/testimonials';
import { AboutComponent } from './sections/about/about.component';
import { AreasComponent } from './sections/areas/areas.component';
import { ContactComponent } from './sections/contact/contact.component';
import { CtaFinalComponent } from './sections/cta-final/cta-final.component';
import { FaqComponent } from './sections/faq/faq.component';
import { HeroComponent } from './sections/hero/hero.component';
import { JourneyComponent } from './sections/journey/journey.component';
import { LocationsComponent } from './sections/locations/locations.component';
import { ManifestoComponent } from './sections/manifesto/manifesto.component';
import { MarqueeComponent } from './sections/marquee/marquee.component';
import { TestimonialsComponent } from './sections/testimonials/testimonials.component';
import { TreatmentsComponent } from './sections/treatments/treatments.component';
import { FooterComponent } from './shared/footer/footer.component';
import { HeaderComponent } from './shared/header/header.component';
import { IntroComponent } from './shared/intro/intro.component';
import { PrivacyDialogComponent } from './shared/privacy/privacy-dialog.component';
import { SvgDefsComponent } from './shared/svg-defs/svg-defs.component';
import { WhatsappFabComponent } from './shared/whatsapp-fab/whatsapp-fab.component';

@Component({
  selector: 'app-root',
  imports: [
    SvgDefsComponent,
    IntroComponent,
    HeaderComponent,
    HeroComponent,
    ManifestoComponent,
    AreasComponent,
    TreatmentsComponent,
    MarqueeComponent,
    AboutComponent,
    JourneyComponent,
    LocationsComponent,
    TestimonialsComponent,
    FaqComponent,
    ContactComponent,
    CtaFinalComponent,
    FooterComponent,
    WhatsappFabComponent,
    PrivacyDialogComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-svg-defs />
    <app-intro />
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <app-header />

    <main id="conteudo" tabindex="-1">
      <app-hero />
      <!-- Abaixo da dobra: HTML completo no prerender; JS hidratado ao entrar na tela (ou ao usar o menu). -->
      @defer (hydrate on viewport; hydrate when hydrateAll()) {
        <app-manifesto />
        <app-areas />
        <app-treatments />
        <app-marquee />
      }
      @defer (hydrate on viewport; hydrate when hydrateAll()) {
        <app-about />
        <app-journey />
        <app-locations />
        @if (testimonialsEnabled) {
          <app-testimonials />
        }
        <app-faq />
      }
      @defer (hydrate on viewport; hydrate when hydrateAll()) {
        <app-contact />
        <app-cta-final />
      }
    </main>

    @defer (hydrate on viewport; hydrate when hydrateAll()) {
      <app-footer />
    }
    <app-whatsapp-fab />
    <app-privacy-dialog />
  `,
  styles: `
    main:focus {
      outline: none;
    }
  `,
})
export class App {
  protected readonly hydrateAll = inject(HydrationGateService).all;
  protected readonly testimonialsEnabled = TESTIMONIALS.enabled && TESTIMONIALS.items.length > 0;

  constructor() {
    inject(SeoService).apply();
  }
}
