import { Injectable, isDevMode } from '@angular/core';
import { LOCATIONS, Location } from '../data/locations';
import { WHATSAPP, WhatsappMessageKey } from '../data/site-content';

export type WhatsappContext =
  | { readonly kind: 'message'; readonly key: Exclude<WhatsappMessageKey, 'location'> }
  | { readonly kind: 'location'; readonly locationId: Location['id'] }
  | { readonly kind: 'custom'; readonly text: string; readonly locationId?: Location['id'] };

/**
 * Único lugar que monta links do WhatsApp (AGENTS.md §7).
 * - com número: https://wa.me/<numero>?text=<mensagem>
 * - sem número: https://wa.me/?text=<mensagem> (a pessoa escolhe o contato) + aviso em desenvolvimento
 */
@Injectable({ providedIn: 'root' })
export class WhatsappService {
  private warned = false;

  /** true quando existe ao menos um número diferente por clínica. */
  readonly hasPerLocationNumbers = LOCATIONS.some(
    (l) => !!sanitize(l.whatsapp) && sanitize(l.whatsapp) !== sanitize(WHATSAPP.defaultNumber),
  );

  link(ctx: WhatsappContext): string {
    const text = this.text(ctx);
    const locationId = ctx.kind === 'location' ? ctx.locationId : ctx.kind === 'custom' ? ctx.locationId : undefined;
    const number = this.numberFor(locationId);
    const query = `?text=${encodeURIComponent(text)}`;

    if (!number) {
      this.warnMissingNumber();
      return `https://wa.me/${query}`;
    }
    return `https://wa.me/${number}${query}`;
  }

  /** Atalhos usados nos templates. */
  default(): string {
    return this.link({ kind: 'message', key: 'default' });
  }

  forLocation(id: Location['id']): string {
    return this.link({ kind: 'location', locationId: id });
  }

  text(ctx: WhatsappContext): string {
    switch (ctx.kind) {
      case 'message':
        return WHATSAPP.messages[ctx.key];
      case 'location': {
        const loc = findLocation(ctx.locationId);
        return WHATSAPP.messages.location.replace('{clinica}', loc.clinic).replace('{bairro}', loc.district);
      }
      case 'custom':
        return ctx.text;
    }
  }

  private numberFor(locationId?: Location['id']): string {
    const local = locationId ? sanitize(findLocation(locationId).whatsapp) : '';
    return local || sanitize(WHATSAPP.defaultNumber);
  }

  private warnMissingNumber(): void {
    if (this.warned || !isDevMode()) return;
    this.warned = true;
    console.warn('[WhatsApp] Nenhum número configurado. Preencha WHATSAPP.defaultNumber em core/data/site-content.ts.');
  }
}

function sanitize(value: string): string {
  return value.replace(/\D/g, '');
}

function findLocation(id: Location['id']): Location {
  const loc = LOCATIONS.find((l) => l.id === id);
  if (!loc) throw new Error(`Local desconhecido: ${id}`);
  return loc;
}
