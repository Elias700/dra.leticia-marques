import { DestroyRef, NgZone, afterNextRender, inject } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollAnimationService } from './scroll-animation.service';

export interface AnimationScope {
  readonly anim: ScrollAnimationService;
  /** Executa mais animações dentro do mesmo gsap.context (para setups assíncronos). */
  add(fn: () => void): void;
  /** true depois que o host foi destruído. */
  readonly destroyed: () => boolean;
}

export interface AnimationHostOptions {
  /** Roda o setup mesmo com prefers-reduced-motion (o setup decide o que fazer). */
  readonly runWhenReduced?: boolean;
  /** Ignora a fila ociosa (efeitos que precisam existir desde o início, ex.: pin). */
  readonly immediate?: boolean;
}

/**
 * Padrão comum das diretivas: só no navegador, depois do render (SSR-safe),
 * fora da zona do Angular, com gsap.context() + ctx.revert() ao destruir.
 * Deve ser chamado no construtor (contexto de injeção).
 */
export function animationHost(
  el: HTMLElement,
  setup: (scope: AnimationScope) => void | Promise<void> | (() => void),
  options: AnimationHostOptions = {},
): void {
  const anim = inject(ScrollAnimationService);
  const zone = inject(NgZone);
  const destroyRef = inject(DestroyRef);

  let ctx: gsap.Context | undefined;
  let destroyed = false;

  afterNextRender(() => {
    if (!anim.isBrowser) return;
    anim.init();
    if (!anim.enabled && !options.runWhenReduced) return;

    const run = () => {
      if (destroyed) return;
      ctx = gsap.context(() => {}, el);
      const scope: AnimationScope = {
        anim,
        add: (fn) => {
          if (!destroyed) ctx?.add(fn);
        },
        destroyed: () => destroyed,
      };
      ctx.add(() => {
        const result = setup(scope);
        // Função retornada = limpeza executada no ctx.revert().
        if (typeof result === 'function') return result;
        return undefined;
      });
    };

    zone.runOutsideAngular(() => {
      // Na tela agora (ex.: hero): imediato. Abaixo da dobra: em tempo ocioso, em fatias curtas.
      const top = el.getBoundingClientRect().top;
      if (options.immediate || top < window.innerHeight) run();
      else anim.schedule(run);
    });
  });

  destroyRef.onDestroy(() => {
    destroyed = true;
    ctx?.revert();
  });
}

/**
 * Dentro do scroll horizontal, só usa `containerAnimation` para elementos que começam FORA da tela
 * (à direita). O 1º painel já está visível antes do pin e precisa do gatilho vertical comum.
 */
export function horizontalContainer(
  el: Element,
  container: gsap.core.Animation | null | undefined,
): gsap.core.Animation | null {
  if (!container) return null;
  return el.getBoundingClientRect().left > window.innerWidth * 0.85 ? container : null;
}

/** Configuração padrão de gatilho de entrada (cedo e uma vez). */
export function enterTrigger(
  trigger: Element,
  containerAnimation?: gsap.core.Animation | null,
  start = 'top 85%',
): ScrollTrigger.Vars {
  const container = horizontalContainer(trigger, containerAnimation);
  return container
    ? { trigger, containerAnimation: container, start: 'left 85%', once: true }
    : { trigger, start, once: true };
}
