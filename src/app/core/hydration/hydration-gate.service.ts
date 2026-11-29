import { Injectable, signal } from '@angular/core';

/**
 * As seções abaixo da dobra hidratam quando entram na tela (`hydrate on viewport`).
 * Este sinal força a hidratação de tudo (ex.: ao clicar numa âncora do menu), para que
 * o scroll horizontal e os pins já existam antes de rolarmos até a seção.
 */
@Injectable({ providedIn: 'root' })
export class HydrationGateService {
  readonly all = signal(false);

  hydrateAll(): boolean {
    const wasHydrated = this.all();
    this.all.set(true);
    return !wasHydrated;
  }
}
