# Análise do clone (`src/clone`) — Fase 0

> Referência de **movimento** apenas. Nada de texto, imagem, logo, fonte (Typekit) ou layout do site original entra no projeto. `src/clone` fica fora do build.

## 1. O que é o clone

- Site espelhado: ERA Residence (Webflow), capturado pelo VibeCloner.
- Animação toda num único script customizado: `mirror/assets.slater.app/slater/20164/60900.qo531e0.js` (~59 KB, minificado). O restante é Webflow, jQuery e rastreadores.
- Breakpoint único: **992px** (`breakPoint`). Abaixo disso, a maioria dos efeitos pesados é desligada via `gsap.matchMedia()` ou `data-mob="off"`.

### Bibliotecas e versões

| Biblioteca | Versão | Uso no clone | Vamos usar? |
|---|---|---|---|
| GSAP | 3.15 | Motor de todas as animações | **Sim** (`gsap` no npm) |
| ScrollTrigger | 3.15 | Reveals, scrub, pin, horizontal | **Sim** (incluso no pacote `gsap`) |
| SplitText | 3.15 | Split por linha/palavra/letra com máscara | **Sim** (gratuito e incluso no `gsap` desde 3.13) |
| CustomEase | 3.15 | Curvas próprias (ver §3) | **Sim** (incluso no `gsap`) |
| Lenis | 1.3.21 | Smooth scroll global, ligado ao `gsap.ticker` | **Sim**, só no desktop (`lenis` no npm) |
| Lottie-web | 5.12.2 | Logo animada de créditos no rodapé | Não (sem necessidade) |
| Barba.js | core | Transição entre páginas | Não (one-page) |
| Swiper | — | Carrossel livre | Não |
| jQuery / Webflow | 3.5.1 | Runtime do Webflow | Não |

Novas dependências na Fase 1: **apenas `gsap` e `lenis`** (as mesmas do clone, como pede o AGENTS.md §2).

## 2. Constantes de tempo do clone → ajuste para o nosso ritmo

| Constante | Clone | Nosso projeto | Motivo |
|---|---|---|---|
| `durS` | 0.4s | 0.35s | saídas/hovers |
| `durM` | 0.8s | 0.6s | — |
| `durL` | 1.2s | 0.8s | AGENTS §4: entradas de 0.5–0.9s |
| `stagger` | 0.1s | 0.06s (letras 0.02s) | stagger curto |
| `delayReveal` | 0.3s | 0.1s | nada importante espera > 0.3s |
| `start` dos reveals | `top bottom` | `top 85%` | AGENTS §4 |
| `once` | true | true | — |
| Preloader | ~5–6s (barra de 4s) | **≤ 1s, 1× por sessão** | não pode atrasar o LCP |

## 3. Easings (CustomEase) do clone

| Nome | Curva | Equivalente que usaremos |
|---|---|---|
| `Out` | `0.25,1,0.5,1` | `expo.out` / `power4.out` para entradas |
| `InOut` | `0.75,0,0.25,1` | máscaras orgânicas e trocas de imagem |
| `In` | `0.5,0,0.75,0` | saídas |
| `Ease` | `0.25,0.1,0.25,1` | hovers de texto |
| `diveIn` | `0.6,0,0,1` | abertura final da intro |
| `horScroll` | `0.25,0,0.75,1` | scroll horizontal das áreas |

Os tokens CSS (`--ease-out`, `--ease-in-out`…) espelham essas curvas para transições em CSS puro.

## 4. Inventário das animações

| # | Animação (função no clone) | Gatilho | Duração / easing / stagger | Mobile (< 992px) |
|---|---|---|---|---|
| A1 | **Preloader em arco** (`animatePreloaederIntro/Short`): máscara em forma de arco (CSS vars `--arch-w`, `--arch-y`) cresce do pé da tela e "mergulha" revelando o hero; a imagem do hero vai de `scale .75→1` | load; versão curta se `sessionStorage.hasVisited` | ~5s (intro) / ~3s (curta); `InOut` + `diveIn`; trava o scroll | mesmo efeito, arco mais largo (40vw/50vw) |
| A2 | **Smooth scroll** (`initLenis`) | global | `duration 1.2`, easing expo; `lagSmoothing(0)` | ativo (nós desligaremos) |
| A3 | **Troca de tema do header** (`initThemeChange`) | ScrollTrigger por seção `data-bg=light/dark/color` | troca de classe instantânea | igual |
| A4 | **Snap de seções** (`initSnapSections`) | fim do scroll (Lenis) | `durL` | desligado |
| A5 | **Texto "a"** — letras giram em X e deslizam (`animateTextA`) | entra na tela, `once` | `rotateX 90→0`, `x 10rem→0`, 1.2s `Out`, stagger .1 | igual |
| A6 | **Texto "h"** — títulos por letra, giro em Y (`animateTextH`) | entra na tela, `once` | `yPercent 50→0`, `rotateY 90→0`, 1.2s, stagger .05 | igual |
| A7 | **Texto "p"** — parágrafos por linha com máscara (`animateTextP`) | entra na tela, `once` | `yPercent 110→0`, 1.2s `Out`, stagger .1 | igual |
| A8 | **Container "ctn"** — fade + sobe (`animateCtn`) | entra na tela, `once` | `y 3.3rem→0`, opacity | `y 11.5rem` |
| A9 | **Linha "line"** — `clip-path: inset()` de cima p/ baixo (`animateLine`) | entra na tela, `once` | 1.2s `Out` | igual |
| A10 | **Slide de imagem** — `clip-path` poligonal diagonal + imagem interna `scale 1.5→1`, `xPercent 25→0` (`animateSlide`) | entra na tela / troca de aba | 1.2s `InOut` | igual |
| A11 | **Parallax de imagem** (`initAllParallax`: `img`, `img-in`, `img-out`, `ctn-up/down`) | scrub | `yPercent ±15/20`, `scrub .5`, `ease none` | opt-out por `data-mob="off"` |
| A12 | **Hero "flow"** (`initTranistionFlow` › hero): conteúdo sobe mais rápido que o fundo; fundo faz zoom `scale 1→2` | scrub (hero-scroll-area) | `ease In` | só o zoom |
| A13 | **Texto circular** abrindo `word-spacing 0→10rem` | scrub | `ease none` | igual |
| A14 | **Bloco que cresce** `scale .75→1` + opacity, com reveal de texto | scrub a partir de `top 30%` | `scrub .5` | igual |
| A15 | **Scroll horizontal** (`.loc-scroll-area`): altura da seção = largura da trilha; trilha `x → -largura`; linhas do título em velocidades diferentes (`gsap.utils.wrap`); flor em parallax; reveals internos com `containerAnimation` | scrub com pin | `horScroll`, `scrub .25` | **desligado** (vira vertical) |
| A16 | **Desenho por clip-path** `inset(0 100% 0 0) → inset(0)` (mapa/linha) | entra na tela (dentro do horizontal) | 2.4s `Out` | igual |
| A17 | **Zoom-out de fundo** `scale 1.15→1` | scrub | `Ease` | igual |
| A18 | **Zoom-through** — lista escala `1→2` enquanto a seção some | scrub | `ease In` | igual |
| A19 | **Janela em arco** — molduras poligonais se abrem e a cena escala `1→1.84` | scrub | `InOut` | desligado |
| A20 | **Rodapé "cortina"** — seção anterior encolhe por `clip-path inset(8% 22%)` e o rodapé cresce `.75→1` | scrub | `scrub .5` | inset menor |
| A21 | **Botão magnético** (`initMagneticEffect`) | mousemove | segue com `power4.out 1.6s`; volta com `elastic.out(1,.3)`; força 25/16 em | desligado |
| A22 | **Hover de menu** — letras rolam p/ cima e trocam (`initNavItemHover`) | hover | `durM`, stagger por posição | — |
| A23 | **Hover de link** — letras giram em Y + sublinhado `scaleX` (`initLinkHover`) | hover | `durM`, stagger/4 | — |
| A24 | **Botão circular** — arco SVG cresce via `stroke-dasharray` (`initBtnCircleHover`) | hover | `durM InOut` | — |
| A25 | **Logo girando conforme a velocidade do scroll** (`initLogo`) | ticker + velocidade do Lenis | 30°/s + 10×velocidade | igual |
| A26 | **Barra de progresso do scroll** com % (`initScrollBar`) | scroll | contínuo | desligado |
| A27 | **Acordeão** — altura `0→auto`, ícone gira, texto revela por linha (`initAccordion`) | clique | `durL Out` | igual |
| A28 | **Slider/abas com máscara** + barra de progresso (`initSlider`, `initTabs`) | clique / auto 6s | A10 + A6/A7 | igual |
| A29 | **Menu em tela cheia** — overlay, ícone gira, textos revelam, scroll travado (`initModalMenu`) | clique | `durL` | igual |
| A30 | **Tooltip que segue o cursor** (`initFloatingTips`) | mousemove | `power3`, 2.4s | desligado |
| A31 | **Vídeo play/pause no scroll** | entra/sai da tela | — | igual |
| A32 | **Aviso de cookies** desliza de baixo | load | `durM Out` | igual |

## 5. Mapa: animação → seção do novo site → diretiva Angular

| Seção (Fase 2) | Efeitos | Vem do clone | Diretiva(s) |
|---|---|---|---|
| **Intro** | Logo surge sobre off-white; **máscara orgânica** (gota/blob, não arco) cresce e mergulha revelando o hero; foto do hero `scale .9→1`. ≤ 1s, 1× por sessão, sem travar LCP (hero já renderizado por baixo) | A1 (adaptado e encurtado) | `IntroComponent` + `ScrollAnimationService` |
| **Header** | Transparente → off-white com blur; troca de tema por seção clara/escura; hover de links com letras rolando; menu mobile em tela cheia | A3, A22, A29 | `appBgShift` (tema), `appMagnetic` (CTA) |
| **Hero** | Assinatura com reveal por letra; h1 e linha de apoio por linha; **foto com `appOrganicMask` + `appSkinGlow`**; parallax em camadas (texto sobe mais rápido que a foto) e leve zoom ao sair | A6, A7, A11, A12 | `appSplitText`, `appOrganicMask`, `appSkinGlow`, `appParallax`, `appMagnetic` |
| **Manifesto** (oliva) | Palavras acendendo no scroll (opacidade .2→1 por palavra, scrub); **ramo botânico dourado desenhado**; grão + brilho quente no fundo | A13 (scrub de texto), A16 (desenho) | `appTextHighlight`, `appDrawSvg` |
| **Facial · Corporal · Capilar** (seção-assinatura, oliva) | Desktop: **scroll horizontal com pin** (≤ 250%), nome da área gigante com velocidades diferenciais, fotos com **`appOrganicMask`**, contador "01 / 03" e linha dourada de progresso; reveals internos com `containerAnimation`. Mobile: painéis verticais com reveal | A15, A6, A9, A26 (progresso) | `appHorizontalScroll`, `appOrganicMask`, `appSplitText`, `appReveal` |
| **Tratamentos em destaque** | Foto grande com parallax + texto sobreposto; lista interativa (hover no nome troca a imagem com máscara diagonal); bloco capilar com **linhas botânicas** | A10, A11, A23 | `appImageMask`, `appParallax`, `appReveal`, `appDrawSvg` |
| **Marquee** | Faixa tipográfica infinita; acelera e inverte com a velocidade do scroll | A25 (mesma lógica de velocidade) | `appMarquee` |
| **Sobre** | Título-frase com reveal por linha; retrato com **`appOrganicMask` + `appSkinGlow`** e parallax; moldura dourada desenhada | A7, A11, A9 | `appSplitText`, `appOrganicMask`, `appSkinGlow`, `appParallax`, `appDrawSvg` |
| **A consulta, passo a passo** | Pin curto (≤ 150%); números 01–04 em contorno dourado que se **preenchem** (clip-path) conforme o scroll; linha de progresso | A9, A16, A14 | `appPinSection`, `appDrawSvg` |
| **Onde atendo** | Cards em reveal com stagger; hover com elevação + borda dourada; bairro em tipografia grande com reveal por letra; mapa com zoom-out suave ao entrar | A8, A6, A17 | `appReveal`, `appSplitText` |
| **FAQ** | Acordeão: altura animada, ícone "+" gira, resposta revela por linha (respostas sempre no HTML) | A27 | `FaqComponent` (sem lib extra) |
| **CTA final** (oliva) | Assinatura gigante com reveal por letra; foto com `appSkinGlow`; botão magnético grande; **efeito cortina** na transição para o rodapé | A5/A6, A21, A20 | `appSplitText`, `appSkinGlow`, `appMagnetic`, `appBgShift` |
| **Footer** | Cresce `.92→1` enquanto o CTA encolhe (cortina); links com hover de letras | A20, A23 | `appReveal` |
| **Global** | Lenis leve no desktop (desligado no touch); fundo trocando de cor suavemente entre seções | A2, A3 | `ScrollAnimationService`, `appBgShift` |
| **WhatsApp (FAB)** | Aparece depois do hero (slide-up); rótulo deslizante no hover | A32 (mesma entrada) | `WhatsappFabComponent` |

### Assinaturas da marca (não existem no clone; criadas para o projeto)

- **`appOrganicMask`**: `clip-path: path()`/SVG `clipPath` com blob de curvas suaves que cresce de um ponto (`scale 0→1` no clipPath) + imagem com `scale 1.12→1`. Usos: **intro, hero, áreas, sobre**.
- **`appSkinGlow`**: `::after` com `radial-gradient` dourado/rosé, `mix-blend-mode: soft-light`, `opacity 0→.55→.3` uma vez (~0.8s). Usos: **hero, sobre, CTA final**.
- **Linhas botânicas (`appDrawSvg`)**: ramos/folhas em traço fino `#B49A61`, desenhados com `stroke-dashoffset`. Usos: **manifesto, divisores entre seções, moldura do "Sobre", bloco capilar, CTA final**.

### O que NÃO será aproveitado

Snap de seções (A4), barra de scroll customizada arrastável (A26 — só a ideia do progresso), tooltip que segue o cursor (A30), Lottie, Barba, Swiper, filtros/ordenação de apartamentos, lightbox, vídeos, cookies (não há rastreadores).

## 6. Regras de implementação (resumo)

- Tudo em `afterNextRender()` + `NgZone.runOutsideAngular()`, com `gsap.context()` e `ctx.revert()` no `DestroyRef`.
- Estado oculto só com `.js-anim` no `<html>`; sem JS, com `prefers-reduced-motion` ou na impressão, tudo fica visível.
- Animar apenas `transform`, `opacity` e `clip-path`. `gsap.matchMedia()` com `(min-width: 992px) and (pointer: fine)` para pins longos, horizontal, magnético e Lenis.
- SplitText sempre com `aria` preservado (o texto original continua acessível) e `revert()` ao destruir.
