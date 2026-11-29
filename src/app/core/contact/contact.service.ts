import { Injectable, inject } from '@angular/core';
import { LOCATIONS } from '../data/locations';
import { CONTACT_FORM } from '../data/site-content';
import { WhatsappService } from './whatsapp.service';

export interface ContactRequest {
  readonly name: string;
  readonly phone: string;
  readonly area: string;
  readonly location: string;
  readonly period: string;
  readonly consent: boolean;
}

export type ContactResult =
  | { readonly status: 'sent' }
  | { readonly status: 'whatsapp'; readonly url: string }
  | { readonly status: 'error' };

/**
 * Envio do formulário, desacoplado da interface.
 * TODO: definir CONTACT_FORM.endpoint (ex.: Formspree, função serverless ou CRM).
 * Sem endpoint: monta a mensagem e devolve um link do WhatsApp com os dados digitados.
 * Sem upload de fotos e sem histórico clínico (LGPD).
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly wa = inject(WhatsappService);

  async send(req: ContactRequest): Promise<ContactResult> {
    if (!CONTACT_FORM.endpoint) {
      return { status: 'whatsapp', url: this.whatsappFallback(req) };
    }
    try {
      const res = await fetch(CONTACT_FORM.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...req, origem: 'site' }),
      });
      return res.ok ? { status: 'sent' } : { status: 'error' };
    } catch {
      return { status: 'error' };
    }
  }

  whatsappFallback(req: ContactRequest): string {
    const loc = LOCATIONS.find((l) => l.id === req.location);
    const lines = [
      'Olá, Drª. Letícia! Vim pelo site e gostaria de agendar uma consulta.',
      `Nome: ${req.name}`,
      `Telefone: ${req.phone}`,
      req.area ? `Interesse: ${req.area}` : '',
      loc ? `Local preferido: ${loc.clinic} (${loc.district})` : '',
      req.period ? `Melhor período: ${req.period}` : '',
    ].filter(Boolean);
    return this.wa.link({ kind: 'custom', text: lines.join('\n'), locationId: loc?.id });
  }
}
