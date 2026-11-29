import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { IconComponent } from '../icon/icon.component';
import { LocationSelectorComponent } from '../location-selector/location-selector.component';

/**
 * Botão flutuante de WhatsApp: rosé com ícone branco, 56px (mobile) / 60px (desktop).
 * Aparece depois do hero e some enquanto há um CTA principal na tela (elementos [data-fab-hide]).
 * Se houver números diferentes por clínica, abre um mini-seletor acessível.
 */
@Component({
  selector: 'app-whatsapp-fab',
  imports: [IconComponent, LocationSelectorComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-visible]': 'visible() || open()' },
  templateUrl: './whatsapp-fab.component.html',
  styleUrl: './whatsapp-fab.component.scss',
})
export class WhatsappFabComponent {
  protected readonly wa = inject(WhatsappService);
  private readonly doc = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected readonly visible = signal(false);
  protected readonly open = signal(false);
  protected readonly withSelector = this.wa.hasPerLocationNumbers;
  private readonly trigger = viewChild<ElementRef<HTMLButtonElement>>('trigger');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const hiders = new Set<Element>();
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => (e.isIntersecting ? hiders.add(e.target) : hiders.delete(e.target)));
          this.visible.set(hiders.size === 0);
        },
        { threshold: 0.12 },
      );
      this.doc.querySelectorAll('[data-fab-hide]').forEach((el) => io.observe(el));

      const onDocClick = (e: MouseEvent) => {
        if (this.open() && !this.host.contains(e.target as Node)) this.open.set(false);
      };
      this.doc.addEventListener('click', onDocClick);
      destroyRef.onDestroy(() => {
        io.disconnect();
        this.doc.removeEventListener('click', onDocClick);
      });
    });
  }

  protected toggle(): void {
    this.open.update((v) => !v);
    if (this.open()) {
      queueMicrotask(() => this.host.querySelector<HTMLAnchorElement>('.fab__panel a')?.focus());
    }
  }

  protected close(returnFocus = true): void {
    this.open.set(false);
    if (returnFocus) this.trigger()?.nativeElement.focus();
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.open()) {
      event.stopPropagation();
      this.close();
    }
  }
}
