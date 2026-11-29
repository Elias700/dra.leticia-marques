import { TestBed } from '@angular/core/testing';
import { WhatsappService } from './core/contact/whatsapp.service';

describe('WhatsappService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('gera link sem número com a mensagem codificada', () => {
    const wa = TestBed.inject(WhatsappService);
    const url = wa.link({ kind: 'message', key: 'default' });
    expect(url.startsWith('https://wa.me/?text=')).toBe(true);
    expect(decodeURIComponent(url.split('text=')[1])).toContain('Vim pelo site');
  });

  it('usa clínica e bairro na mensagem por local', () => {
    const wa = TestBed.inject(WhatsappService);
    const text = decodeURIComponent(wa.forLocation('aldeota').split('text=')[1]);
    expect(text).toContain('Clínica Posturale (Aldeota)');
  });
});
