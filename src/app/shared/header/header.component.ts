import { DOCUMENT, NgOptimizedImage } from '@angular/common';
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
import { ScrollAnimationService } from '../../core/animations';
import { DOCTOR_ID_LINE, NAV_LINKS } from '../../core/data/site-content';
import { IconComponent } from '../icon/icon.component';
import { WhatsappButtonComponent } from '../whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'app-header',
  imports: [NgOptimizedImage, IconComponent, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  host: {
    '[class.is-scrolled]': 'scrolled()',
    '[class.is-open]': 'menuOpen()',
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class HeaderComponent {
  private readonly anim = inject(ScrollAnimationService);
  private readonly doc = inject(DOCUMENT);

  protected readonly links = NAV_LINKS;
  protected readonly idLine = DOCTOR_ID_LINE;
  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);

  private readonly toggleBtn = viewChild<ElementRef<HTMLButtonElement>>('toggle');
  private readonly menu = viewChild<ElementRef<HTMLElement>>('menu');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const onScroll = () => {
        const s = window.scrollY > 24;
        if (s !== this.scrolled()) this.scrolled.set(s);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });
  }

  protected go(event: Event, id: string): void {
    event.preventDefault();
    const wasOpen = this.menuOpen();
    this.closeMenu(false);
    // Espera o menu fechar (e o scroll destravar) antes de rolar.
    setTimeout(() => this.anim.scrollToId(id), wasOpen ? 60 : 0);
  }

  protected toggleMenu(): void {
    this.menuOpen() ? this.closeMenu() : this.openMenu();
  }

  private openMenu(): void {
    this.menuOpen.set(true);
    this.anim.stop();
    this.doc.documentElement.classList.add('menu-locked');
    setTimeout(() => this.menu()?.nativeElement.querySelector<HTMLElement>('a, button')?.focus(), 50);
  }

  protected closeMenu(returnFocus = true): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.anim.start();
    this.doc.documentElement.classList.remove('menu-locked');
    if (returnFocus) this.toggleBtn()?.nativeElement.focus();
  }

  /** Trap de foco simples dentro do menu mobile. */
  protected trapFocus(event: KeyboardEvent): void {
    if (event.key !== 'Tab') return;
    const root = this.menu()?.nativeElement;
    const toggle = this.toggleBtn()?.nativeElement;
    if (!root || !toggle) return;
    const focusables = [
      toggle,
      ...Array.from(root.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')),
    ];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = this.doc.activeElement;
    if (event.shiftKey && active === first) {
      last.focus();
      event.preventDefault();
    } else if (!event.shiftKey && active === last) {
      first.focus();
      event.preventDefault();
    }
  }
}
