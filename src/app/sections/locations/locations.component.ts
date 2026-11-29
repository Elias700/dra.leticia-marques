import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { inject } from '@angular/core';
import { RevealDirective, SplitTextDirective } from '../../core/animations';
import { WhatsappContext } from '../../core/contact/whatsapp.service';
import { LOCATIONS, Location, fullAddress, mapsQuery } from '../../core/data/locations';
import { DOCTOR_ID_LINE } from '../../core/data/site-content';
import { IconComponent } from '../../shared/icon/icon.component';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/**
 * Onde atendo: 3 clínicas, com mapa carregado só sob demanda (clique), "Como chegar"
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

  protected loadMap(loc: Location): void {
    const src = `https://www.google.com/maps?q=${encodeURIComponent(mapsQuery(loc))}&output=embed`;
    this.maps.update((m) => ({ ...m, [loc.id]: this.sanitizer.bypassSecurityTrustResourceUrl(src) }));
  }
}
