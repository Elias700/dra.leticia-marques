import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, NgZone, PLATFORM_ID, inject } from '@angular/core';
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import type Lenis from 'lenis';
import { HydrationGateService } from '../hydration/hydration-gate.service';

/** Mesmo breakpoint do clone para efeitos pesados (pins longos, horizontal, magnético, Lenis). */
export const DESKTOP_QUERY = '(min-width: 992px)';
export const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export const INTRO_STORAGE_KEY = 'dlm-intro-seen';
export const INTRO_PENDING_CLASS = 'intro-pending';

/**
 * Inicializa GSAP + ScrollTrigger + SplitText + CustomEase e o Lenis (só desktop),
 * no navegador e fora da zona do Angular. Idempotente: pode ser chamado por qualquer diretiva.
 */
@Injectable({ providedIn: 'root' })
export class ScrollAnimationService {
  private readonly doc = inject(DOCUMENT);
  private readonly zone = inject(NgZone);
  private readonly gate = inject(HydrationGateService);
  readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private initialized = false;
  private lenis: Lenis | null = null;
  private refreshTimer: ReturnType<typeof setTimeout> | undefined;

  /** A intro vai rodar nesta visita (decidido pelo script inline do index.html). */
  introWillPlay = false;
  private resolveIntroReveal!: () => void;
  /** Resolve quando a máscara da intro começa a abrir (o hero anima junto). */
  readonly introReveal: Promise<void> = new Promise((r) => (this.resolveIntroReveal = r));

  get reducedMotion(): boolean {
    return this.isBrowser && matchMedia(REDUCED_MOTION_QUERY).matches;
  }

  get isDesktop(): boolean {
    return this.isBrowser && matchMedia(DESKTOP_QUERY).matches;
  }

  get hasFinePointer(): boolean {
    return this.isBrowser && matchMedia(FINE_POINTER_QUERY).matches;
  }

  /** Animações devem rodar? (navegador e sem prefers-reduced-motion) */
  get enabled(): boolean {
    return this.isBrowser && !this.reducedMotion;
  }

  init(): void {
    if (!this.isBrowser || this.initialized) return;
    this.initialized = true;

    this.zone.runOutsideAngular(() => {
      gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

      // Curvas do clone (docs/clone-analysis.md §3)
      CustomEase.create('brandOut', '0.25,1,0.5,1');
      CustomEase.create('brandInOut', '0.75,0,0.25,1');
      CustomEase.create('brandIn', '0.5,0,0.75,0');
      CustomEase.create('diveIn', '0.6,0,0,1');
      CustomEase.create('horScroll', '0.25,0,0.75,1');

      gsap.defaults({ ease: 'expo.out', duration: 0.8 });
      ScrollTrigger.config({ ignoreMobileResize: true });

      const root = this.doc.documentElement;
      root.classList.add('js-anim');
      this.introWillPlay = root.classList.contains(INTRO_PENDING_CLASS);
      if (!this.introWillPlay) this.resolveIntroReveal();

      if (!this.reducedMotion && this.isDesktop && this.hasFinePointer) {
        void this.startLenis();
      }

      // Um único recálculo depois que fontes e página carregam (refresh é caro em celulares).
      const loaded =
        this.doc.readyState === 'complete'
          ? Promise.resolve()
          : new Promise<void>((r) => window.addEventListener('load', () => r(), { once: true }));
      const fontsPending = !!this.doc.fonts && this.doc.fonts.status !== 'loaded';
      Promise.all([this.doc.fonts?.ready ?? Promise.resolve(), loaded]).then(() => {
        if (fontsPending) this.layoutDirty = true;
        if (this.layoutDirty && !this.draining) {
          this.layoutDirty = false;
          this.refresh();
        }
      });
    });
  }

  private layoutDirty = false;

  /** Sinaliza que um efeito mudou o layout (pin, scroll horizontal) e um refresh será necessário. */
  markLayoutDirty(): void {
    this.layoutDirty = true;
    if (!this.draining) {
      this.layoutDirty = false;
      this.refresh();
    }
  }

  private settleWaiters: Array<() => void> = [];

  /** Resolve quando a próxima fila de animações terminar (ou após o tempo-limite em ms). */
  private nextSettle(timeout: number): Promise<void> {
    return new Promise((resolve) => {
      const done = () => {
        clearTimeout(timer);
        resolve();
      };
      const timer = setTimeout(done, timeout);
      // Ignora conclusões imediatas: a hidratação ainda precisa começar.
      setTimeout(() => this.settleWaiters.push(done), 120);
    });
  }

  private flushSettle(): void {
    const waiters = this.settleWaiters;
    this.settleWaiters = [];
    waiters.forEach((w) => w());
  }

  // ---------- Fila de inicialização em tempo ocioso ----------
  private readonly queue: Array<() => void> = [];
  private draining = false;

  /**
   * Agenda a criação de animações fora da tela para momentos ociosos, em fatias curtas
   * (reduz o Total Blocking Time). Ao terminar, ordena e recalcula os ScrollTriggers.
   */
  schedule(task: () => void): void {
    this.queue.push(task);
    if (this.draining) return;
    this.draining = true;
    this.zone.runOutsideAngular(() => this.drain());
  }

  private drain(): void {
    type Deadline = { timeRemaining(): number; didTimeout: boolean };
    const idle: (cb: (d: Deadline) => void) => void =
      typeof window.requestIdleCallback === 'function'
        ? (cb) => window.requestIdleCallback(cb, { timeout: 500 })
        : (cb) => setTimeout(() => cb({ timeRemaining: () => 8, didTimeout: true }), 16);

    idle((deadline) => {
      const started = performance.now();
      while (this.queue.length && (deadline.timeRemaining() > 3 || performance.now() - started < 12)) {
        this.queue.shift()!();
      }
      if (this.queue.length) {
        this.drain();
      } else {
        this.draining = false;
        ScrollTrigger.sort();
        // Recalcula só se algo mudou o layout (pin, horizontal ou fontes) — o refresh é caro.
        if (this.layoutDirty) {
          this.layoutDirty = false;
          this.refresh();
        } else {
          this.flushSettle();
        }
      }
    });
  }

  /** Chamado pela intro quando a máscara começa a abrir. */
  markIntroReveal(): void {
    this.resolveIntroReveal();
  }

  /** Refresh com debounce (várias diretivas podem pedir ao mesmo tempo). */
  refresh(): void {
    if (!this.isBrowser) return;
    clearTimeout(this.refreshTimer);
    this.refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
      this.flushSettle();
    }, 150);
  }

  /** Velocidade atual do scroll (px/frame no Lenis; px/s no ScrollTrigger normalizado). */
  get velocity(): number {
    return this.lenis?.velocity ?? 0;
  }

  stop(): void {
    this.lenis?.stop();
  }

  start(): void {
    this.lenis?.start();
  }

  /**
   * Rola até a seção compensando o header fixo e move o foco para ela (acessibilidade).
   */
  async scrollToId(id: string): Promise<void> {
    if (!this.isBrowser) return;
    // Seções abaixo da dobra podem ainda não estar hidratadas: hidrata tudo e espera os efeitos montarem.
    if (this.gate.hydrateAll()) await this.nextSettle(1200);
    const target = this.doc.getElementById(id);
    if (!target) return;
    const offset = -(this.headerHeight() + 8);
    const focus = () => {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    };

    // Âncoras dentro do scroll horizontal: posição calculada pela própria seção.
    const resolved = this.anchorResolvers.get(id)?.();
    if (typeof resolved === 'number') {
      if (this.lenis) this.lenis.scrollTo(resolved, { duration: 1.1, onComplete: focus });
      else {
        window.scrollTo({ top: resolved, behavior: this.reducedMotion ? 'auto' : 'smooth' });
        focus();
      }
      history.replaceState(null, '', `#${id}`);
      return;
    }

    if (this.lenis) {
      this.lenis.scrollTo(target, { offset, duration: 1.1, onComplete: focus });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: this.reducedMotion ? 'auto' : 'smooth' });
      focus();
    }
    history.replaceState(null, '', `#${id}`);
  }

  private readonly anchorResolvers = new Map<string, () => number | null>();

  /** Registra um cálculo de posição de rolagem para uma âncora (retorne null para o padrão). */
  registerAnchor(id: string, resolver: () => number | null): () => void {
    this.anchorResolvers.set(id, resolver);
    return () => this.anchorResolvers.delete(id);
  }

  private headerHeight(): number {
    const raw = getComputedStyle(this.doc.documentElement).getPropertyValue('--header-h');
    return parseFloat(raw) || 76;
  }

  /** Lenis só é baixado no desktop (import dinâmico): fica fora do JS inicial do celular. */
  private async startLenis(): Promise<void> {
    const { default: LenisCtor } = await import('lenis');
    this.lenis = new LenisCtor({
      duration: 1.05,
      smoothWheel: true,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    this.lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => this.lenis?.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
}
