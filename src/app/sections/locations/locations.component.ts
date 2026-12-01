import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RevealDirective, SplitTextDirective } from '../../core/animations';
import { WhatsappContext } from '../../core/contact/whatsapp.service';
import { LOCATIONS, Location, fullAddress, mapsQuery } from '../../core/data/locations';
import { DOCTOR_ID_LINE } from '../../core/data/site-content';
import { IconComponent } from '../../shared/icon/icon.component';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/**
 * Onde atendo: 3 clínicas, com mapa carregado automaticamente quando a seção se aproxima da tela
 * (o botão "Ver no mapa" fica como reserva enquanto isso), "Como chegar"
 * (Google Maps e Waze) e WhatsApp com a mensagem do local. Sem logos das clínicas.
 */
@Component({
  selector: 'app-locations',
  imports: [RevealDirective, SplitTextDirective, IconComponent, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.scss',
})
export class LocationsComponent {
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly idLine = DOCTOR_ID_LINE;
  protected readonly maps = signal<Record<string, SafeResourceUrl>>({});

  protected readonly locations = LOCATIONS.map((loc) => ({
    ...loc,
    address: fullAddress(loc),
    context: { kind: 'location', locationId: loc.id } as WhatsappContext,
    gmaps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery(loc))}`,
    waze: `https://waze.com/ul?q=${encodeURIComponent(fullAddress(loc))}&navigate=yes`,
  }));

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const loadAll = () => LOCATIONS.forEach((loc) => this.loadMap(loc));
      if (typeof IntersectionObserver !== 'function') return loadAll();
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io.disconnect();
            loadAll();
          }
        },
        { rootMargin: '600px 0px' },
      );
      io.observe(host);
      destroyRef.onDestroy(() => io.disconnect());
    });
  }

  protected loadMap(loc: Location): void {
    if (this.maps()[loc.id]) return;
    const src = `https://www.google.com/maps?q=${encodeURIComponent(mapsQuery(loc))}&output=embed`;
    this.maps.update((m) => ({ ...m, [loc.id]: this.sanitizer.bypassSecurityTrustResourceUrl(src) }));
  }
}
