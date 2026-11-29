import { Injectable, signal } from '@angular/core';

/** Abre/fecha o modal da Política de Privacidade. */
@Injectable({ providedIn: 'root' })
export class PrivacyService {
  readonly open = signal(false);
  private opener: HTMLElement | null = null;

  show(opener?: EventTarget | null): void {
    this.opener = opener instanceof HTMLElement ? opener : null;
    this.open.set(true);
  }

  hide(): void {
    this.open.set(false);
    this.opener?.focus();
    this.opener = null;
  }
}
