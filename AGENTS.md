# AGENTS.md — Drª. Letícia Marques · Saúde da Pele e Estética Médica

Guia de trabalho para qualquer agente de IA (Claude, Codex, Cursor etc.) neste repositório. Leia este arquivo inteiro antes de qualquer alteração.

## 1. Visão geral do projeto

Landing page da Drª. Letícia Marques, médica que atua em saúde da pele e estética médica em Fortaleza – CE, com atendimento em três clínicas.

| Item | Valor |
|---|---|
| Nome de exibição | Drª. Letícia Marques — Saúde da Pele e Estética Médica |
| Profissional | Drª. Letícia Marques — Médica — CRM-CE 26541 |
| RQE / especialidade | Não informado. Ver a seção 6 antes de usar qualquer título de especialidade |
| Assinatura | "Saúde da pele, beleza e naturalidade." |
| Frase de apresentação | "Vem conhecer quem vai cuidar da sua pele e da sua autoestima." |
| Áreas | Facial · Corporal · Capilar |
| Tratamentos citados | Preenchimento labial · Bioestimulador de colágeno · Tratamentos capilares (outros: só com confirmação) |
| Cidade | Fortaleza – CE |
| WhatsApp, Instagram, horários | TODO (os botões funcionam sem número; ver a seção 7) |
| Idioma | Português do Brasil (pt-BR) |
| Objetivo do site | Transmitir cuidado médico, saúde da pele e naturalidade com sofisticação, apresentar a Drª. e os tratamentos e levar a paciente a agendar uma consulta pelo WhatsApp na clínica mais próxima |
| Tom | Acolhedor, elegante, seguro e médico na medida certa. Pele saudável primeiro, beleza como consequência. Sem exagero, sem promessa, sem padrão de beleza imposto |

### Locais de atendimento (dados reais)

| Clínica | Endereço | Bairro |
|---|---|---|
| Marv Clinic | Rua Martinho Rodrigues, 129 | Fátima |
| Clínica Posturale | Avenida Santos Dumont, 3131 — Torre Del Paseo, 11º andar, sala 1121 | Aldeota |
| Via Clinic | Rua Visconde de Mauá, 2600 | Dionísio Torres |

Todas em Fortaleza – CE. CEPs, horários e dias de atendimento em cada clínica: TODO. As clínicas são locais de atendimento da Drª. Não use os logos delas sem autorização; cite-as pelo nome.

### Conceito: "pele saudável, luz natural"

- **Brilho de pele saudável (glow):** uma luz quente e suave que "acende" sobre as imagens ao entrarem na tela (`appSkinGlow`).
- **Formas orgânicas:** máscaras arredondadas e fluidas (como gotas e contornos suaves) revelando as fotos (`appOrganicMask`), em vez de retângulos duros.
- **Natureza e textura:** o verde-oliva e o dourado da paleta pedem detalhes botânicos de linha fina e um grão sutil nas seções escuras.
- **Três frentes:** facial, corporal e capilar, apresentadas como uma experiência interativa (ver PROMPT.md).

O diferencial do projeto são as animações de scroll, vindas do site de referência clonado em `src/clone`, num nível premium e marcante, sem abrir mão de desempenho, acessibilidade e SEO.

## 2. Stack e convenções

- Angular (versão do `package.json`, sem downgrade nem upgrade de versão maior sem pedir) com TypeScript em modo strict.
- Standalone components, signals, `inject()`, control flow nativo (`@if`, `@for`, `@defer`) e OnPush.
- SSR e prerender com `@angular/ssr` (`ng add @angular/ssr` se faltar) e prerender da rota `/`.
- Estilos em SCSS, com design tokens em CSS custom properties (`src/styles/_tokens.scss`). Sem Bootstrap ou Tailwind, a não ser que o usuário peça.
- Imagens com `NgOptimizedImage` (`ngSrc`, `srcset`/`sizes`, `priority` só no hero), em WebP/AVIF.
- Nomes de arquivos em kebab-case. Código em inglês. Todo o texto visível em português.
- Não adicione dependências sem justificar. Bibliotecas de animação só se o clone já usar a mesma.

### Estrutura de pastas esperada

```
src/
├── app/
│   ├── core/
│   │   ├── animations/        # serviço e diretivas de scroll (port do clone)
│   │   ├── seo/               # SeoService, JSON-LD
│   │   ├── contact/           # whatsapp.service.ts
│   │   └── data/              # site-content.ts, treatments.ts, locations.ts, cases.ts, testimonials.ts
│   ├── sections/              # hero, manifesto, areas, treatments, about, journey, cases, locations, faq, contact
│   ├── shared/                # header, footer, whatsapp-button, whatsapp-fab, location-selector, before-after-reveal, ícones
│   └── app.*.ts
├── clone/                     # SOMENTE REFERÊNCIA, nunca entra no bundle
└── styles/
public/                        # logo, fotos da Drª. e das clínicas, favicon, og-image
docs/
├── clone-analysis.md          # gerado na Fase 0
└── curadoria-imagens.md       # gerado na Fase 0
```

## 3. A pasta `src/clone` (referência)

Só para estudo. Nunca importe, referencie ou empacote arquivos de `src/clone`. Garanta que ela fique fora do build:

- em `tsconfig.app.json`: `"exclude": ["src/clone/**"]`;
- não inclua `src/clone` em assets nem em styles.

Aproveite apenas o comportamento de movimento e de interação (pin, parallax, reveal, split text, máscaras, scrub, scroll horizontal, troca de cor de fundo, zoom, marquee, smooth scroll, loader, menu, hovers, cursor).

- Não copie a identidade do site original: nenhum texto, imagem, logo, fonte licenciada ou layout idêntico.
- Antes de programar, gere `docs/clone-analysis.md` (ver PROMPT.md, Fase 0).
- Código minificado do clone deve ser reescrito em TypeScript limpo e tipado.

## 4. Animações (premium e marcantes, mas rápidas)

### Arquitetura

Centralize em `src/app/core/animations/`:

- `scroll-animation.service.ts`: inicializa a biblioteca (ex.: GSAP + ScrollTrigger, Lenis), registra plugins, faz o refresh;
- diretivas reutilizáveis, por exemplo `appReveal`, `appSplitText`, `appParallax`, `appImageMask`, `appOrganicMask`, `appSkinGlow`, `appPinSection`, `appHorizontalScroll`, `appBgShift`, `appMarquee`, `appMagnetic`, `appTextHighlight`, `appDrawSvg`, configuráveis por `input()`.

### Assinaturas da marca

- **`appOrganicMask`:** a foto surge por uma máscara de forma orgânica (SVG clipPath com curvas suaves) que cresce de um ponto até cobrir a imagem, com leve zoom-out. Use no hero, em "Sobre" e nas áreas.
- **`appSkinGlow`:** ao entrar na tela, um brilho dourado/rosé quente (gradiente radial em `::after`, com `mix-blend-mode: soft-light` ou `screen` e opacidade baixa) floresce sobre a foto e se acomoda, sugerindo pele saudável e luminosa. Uma vez só, sutil (~0.8s).
- **Linhas botânicas:** ramos e folhas em linha fina dourada (`appDrawSvg`) desenhados no scroll como divisores e molduras, sempre discretos.

### Efeitos premium (escolha os mais impactantes do clone e combine)

- Intro com a logo (≤ 1s, uma vez por sessão), revelando o hero com uma máscara orgânica. Nunca atrasa o LCP.
- Hero cinematográfico: título grande com reveal por linha/letra, foto com `appOrganicMask` + `appSkinGlow` e parallax em camadas ao rolar.
- Manifesto com as palavras acendendo no scroll (`appTextHighlight`).
- Facial · Corporal · Capilar: painéis em scroll horizontal com pin no desktop (um painel por área) ou abas grandes com troca de imagem por máscara.
- Lista interativa de tratamentos: o hover no nome troca a imagem ao lado (desktop).
- Marquee em tipografia grande ("Facial · Corporal · Capilar · Saúde da pele · Naturalidade ·"), reagindo à velocidade do scroll.
- Botões magnéticos e com preenchimento animado (desktop); transições suaves de cor de fundo entre seções.

### Ritmo e regras

- Entradas de 0.5–0.9s com `expo.out`/`power4.out` e stagger curto. Nenhum conteúdo importante espera mais de ~0.3s.
- Gatilhos cedo (`start: "top 85%"`) e `once: true` nos reveals de entrada.
- Pins curtos (no máximo ~150% da altura da tela; o horizontal das áreas pode ter até ~250%).
- Smooth scroll (Lenis, se houver) leve no desktop e desligado no celular.
- Celular: reveals e máscaras, sem pins longos, cursor ou efeitos magnéticos.
- Compatível com SSR: use `afterNextRender()`/`isPlatformBrowser()`, `NgZone.runOutsideAngular()` e limpeza com `gsap.context()` + `ctx.revert()`.
- Conteúdo visível sem JS: o estado "escondido" só é aplicado depois que o JS iniciar (classe `.js-anim`).
- Nenhuma seção pode ficar vazia sem a animação (JS desligado, `prefers-reduced-motion` ou print de página inteira).
- `prefers-reduced-motion`: tudo visível e estático, com fades curtos.
- Desempenho: anime só `transform`, `opacity` e `clip-path`; 60 fps num celular intermediário; sem CLS (`aspect-ratio`).
- Âncoras: os links do menu rolam até a seção certa, compensando o header fixo, e o foco vai para a seção.

## 5. Design (nível marca de luxo)

### Paleta (definida pelo cliente: use exatamente estes valores)

| Token | HEX | Papel |
|---|---|---|
| `--color-bg` | `#F2E6D8` | Off-white quente: fundo principal do site |
| `--color-surface` | `#D5BDA5` | Bege sofisticado: fundos de seções e cards |
| `--color-accent` | `#985B58` | Rosé queimado: botões e elementos de destaque |
| `--color-heading` | `#494831` | Verde-oliva escuro: títulos e subtítulos |
| `--color-gold` | `#B49A61` | Dourado: ícones, bordas e detalhes |
| `--color-text` | `#61483D` | Marrom terroso: textos e descrições |
| `--color-white` | `#FFFFFF` | Branco: contraste e áreas de respiro |

### Contraste (WCAG AA) já verificado. Siga estas regras:

- Texto de corpo: marrom `#61483D` sobre off-white (6.8:1), branco (8.4:1) ou bege (4.7:1). ✅
- Títulos: oliva `#494831` sobre off-white (7.6:1), branco (9.3:1) ou bege (5.2:1). ✅
- Botões: fundo rosé `#985B58` com texto branco (5.3:1). ✅
- Rosé como cor de texto sobre off-white dá 4.3:1, abaixo do mínimo para texto pequeno. Use o rosé em texto só em tamanho grande (≥ 24px, ou ≥ 18.7px em negrito), como itálicos de destaque nos títulos, ou escureça o rosé apenas para links pequenos (crie `--color-accent-text`, ex.: `#874E4B`, e informe a mudança).
- Dourado `#B49A61` nunca é usado em texto sobre fundos claros (2.2:1). Use-o só em ícones, bordas, linhas e detalhes decorativos. Sobre o oliva escuro (3.4:1), só em texto grande.
- Seções escuras de impacto: use o verde-oliva `#494831` como fundo com texto branco (9.3:1) e detalhes dourados. Isso dá contraste e ritmo ao site e evita que a página fique toda em tons de bege.

### Como deixar a paleta luxuosa e viva

Os tons são quentes e terrosos; sem cuidado, ficam apagados:

- alterne o off-white com 2–3 seções em oliva escuro (manifesto, áreas e CTA final, por exemplo) e com áreas em branco para respiro;
- use o rosé com intenção (CTAs e itálicos dos títulos) e o dourado em linhas finas, ícones e molduras;
- use fotografia luminosa e o `appSkinGlow` para trazer luz;
- aplique um grão sutil e gradientes radiais de luz quente nas seções escuras;
- evite blocos grandes de bege `#D5BDA5` sem foto ou sem conteúdo forte.

### Direção de arte

- Editorial de beleza e saúde de alto padrão: fotografia grande e luminosa, tipografia protagonista, muito respiro, formas orgânicas, linhas botânicas finas e brilho suave.
- Cada seção tem uma composição própria (tela cheia, grid assimétrico, texto gigante sozinho, faixa horizontal). Nada da sequência repetitiva "foto à esquerda + texto à direita".
- **Sem eyebrows:** não use textos pequenos em caixa-alta acima dos títulos ("SOBRE", "TRATAMENTOS" etc.). O título abre a seção.

### Tipografia

- Serifada editorial de alto contraste para títulos (ex.: Cormorant Garamond, Playfair Display, Bodoni Moda), grande e fluida (`clamp(3rem, 8vw, 7rem)` no hero desktop), em oliva, com itálico na cor rosé (texto grande).
- Sans limpa para o texto (ex.: Jost, Manrope, Inter), em marrom terroso, com no mínimo 16px.
- `font-display: swap` e fontes locais com licença livre.

### Imagens

- Use somente as de `public/`. Abra e veja cada imagem antes de decidir onde usar (não decida pelo nome). Nunca invente caminhos.
- Nada de agulhas, seringas, sangue, hematomas, procedimento em andamento ou close de pele com lesões.

### Hero no celular (obrigatório)

- Toda a hero cabe na área visível: `min-height: 100svh` (fallback `100vh`), `padding-bottom: calc(<espaço> + env(safe-area-inset-bottom))`, `viewport-fit=cover` e ~80–100px livres embaixo.
- Na hero mobile: título, uma frase curta e o CTA. Textos longos ficam na seção seguinte.
- Teste em 375×667, 390×844, 430×932 e 360×800.

### Favicon (a partir da logo em `public/`)

Encontre o arquivo de logo em `public/` e gere o conjunto a partir do símbolo/monograma (sem textos pequenos ilegíveis):

- `favicon.ico` (16/32/48), `favicon.svg` (se houver SVG; com variação para modo escuro se necessário);
- `apple-touch-icon.png` 180×180 com fundo da marca (off-white ou oliva);
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`;
- `site.webmanifest` (com `theme_color` `#494831` e `background_color` `#F2E6D8`) e links no `index.html` com `?v=1`.

Remova o favicon padrão do Angular. Se a logo for só PNG/JPG, use a maior resolução, recorte só o símbolo e avise que o SVG é o ideal. Não redesenhe a logo.

### Responsividade

Teste em 320, 375, 414, 768, 1024, 1280, 1440, 1920 e 2560px. Mobile-first, áreas de toque com no mínimo 44×44px e sem rolagem horizontal involuntária.

## 6. Conteúdo e ética médica (CFM, obrigatório)

A publicidade segue a Resolução CFM nº 2.336/2023, o Código de Ética Médica, o Código de Defesa do Consumidor, a LGPD e as regras da Anvisa sobre propaganda de medicamentos. Recomende ao usuário consultar o Manual de Publicidade Médica do CFM e, na dúvida, o CREMEC.

### Identificação obrigatória (rodapé, seção "Sobre", contato e cada local)

**Drª. Letícia Marques — Médica — CRM-CE 26541**

### Especialidade e RQE: atenção

- O usuário não informou RQE. Pelas regras do CFM, a médica só pode se anunciar como especialista numa especialidade com RQE registrado no CRM (e o número do RQE deve aparecer junto).
- "Estética médica" e "saúde da pele" não são especialidades reconhecidas. Descrevem a área de atuação e podem ser usadas assim ("atua em saúde da pele e estética médica").
- Não use "dermatologista" nem "especialista em …" sem confirmação do RQE. Pergunte ao usuário se ela tem RQE e em qual especialidade.
- Pós-graduações podem ser citadas como pós-graduação, conforme as regras do CFM, sem dar a entender que são especialidade.

### Proibido

- prometer resultado ("rejuvenesça", "pele perfeita", "acabe com a queda de cabelo", "resultado imediato", "sem dor") e apelos como "sua melhor versão";
- superlativos ("a melhor de Fortaleza") e comparação com outros médicos;
- citar marcas comerciais de medicamentos ou produtos (marcas de bioestimuladores, preenchedores ou toxina). Use os nomes genéricos (ácido hialurônico, bioestimulador de colágeno, toxina botulínica), em tom informativo;
- preços, descontos, campanhas, "avaliação grátis", pacotes, sorteios e brindes (a resolução permite alguns casos com regras; só entram se o usuário pedir, com revisão);
- linguagem que trate características naturais como "defeitos" ou reforce padrões de beleza;
- imagens de procedimento, agulhas, sangue ou pós-procedimento imediato.

### Tratamentos

- Confirmados: preenchimento labial, bioestimulador de colágeno e tratamentos capilares, organizados nas áreas Facial, Corporal e Capilar.
- Quais procedimentos entram em cada área (ex.: no capilar, avaliação da queda, terapias capilares; no corporal, bioestimulador corporal, flacidez, estrias): TODO. Pergunte ao usuário. Até a confirmação, as listas detalhadas ficam no código e ocultas na tela, e cada área mostra só uma descrição geral.
- Textos informativos, terminando em "a indicação é definida na consulta", marcados com `TODO: revisão da Drª.`.

### Antes e depois (opcional, só com condições)

A Resolução CFM 2.336/2023 permite antes e depois com finalidade educativa e com condições: as imagens vêm acompanhadas de indicação, evolução e menção a possíveis complicações, e a variação entre pacientes é informada. A seção só existe se o usuário enviar imagens e confirmar:

- casos da própria Drª. Letícia;
- autorização por escrito das pacientes;
- fotos sem edição, filtro ou IA, com a mesma luz, ângulo e expressão.

Sem isso, não crie a seção (e não deixe espaço vazio). Se ela entrar, use o componente `before-after-reveal` (antes por padrão, depois ao passar o mouse com a máscara orgânica, toque/teclado/leitor de tela/`prefers-reduced-motion`), com **Drª. Letícia Marques — CRM-CE 26541** em cada imagem e o contexto educativo exigido.

### Depoimentos

Só com textos reais fornecidos pelo usuário, publicados de forma fiel e sem dados de saúde identificáveis, com a flag `enabled`. Nunca invente.

### Dados que não podem ser inventados

RQE, formação, pós-graduações, anos de experiência, número de pacientes, prêmios, WhatsApp, Instagram, horários e dias em cada clínica, CEPs, procedimentos não confirmados, durabilidade, número de sessões e valores. Centralize em `site-content.ts`, `treatments.ts` e `locations.ts` com TODO no código.

### Placeholders nunca aparecem na tela

O visitante nunca vê "TODO", "XXXXX" ou telefones falsos: campos sem dado ficam ocultos (`@if`) ou com texto neutro ("horários em breve"). No fim de cada tarefa, liste os TODOs pendentes.

## 7. Botões de WhatsApp (obrigatório, mesmo sem número)

Botões em:

- header;
- hero;
- fim das seções principais;
- cada área (Facial/Corporal/Capilar);
- cada local de atendimento;
- contato;
- rodapé;
- botão flutuante.

Centralize em `site-content.ts` e `locations.ts`:

```ts
export const LOCATIONS = [
  { id: 'fatima', clinic: 'Marv Clinic', street: 'Rua Martinho Rodrigues, 129', district: 'Fátima', city: 'Fortaleza', state: 'CE', zip: '' /* TODO */, whatsapp: '' /* TODO, se for diferente */, hours: '' /* TODO */ },
  { id: 'aldeota', clinic: 'Clínica Posturale', street: 'Avenida Santos Dumont, 3131 — Torre Del Paseo, 11º andar, sala 1121', district: 'Aldeota', city: 'Fortaleza', state: 'CE', zip: '', whatsapp: '', hours: '' },
  { id: 'dionisio-torres', clinic: 'Via Clinic', street: 'Rua Visconde de Mauá, 2600', district: 'Dionísio Torres', city: 'Fortaleza', state: 'CE', zip: '', whatsapp: '', hours: '' },
] as const;

export const WHATSAPP = {
  defaultNumber: '', // TODO: DDI + DDD + número, só dígitos. Ex.: '5585999999999'
  messages: {
    default: 'Olá, Drª. Letícia! Vim pelo site e gostaria de agendar uma consulta.',
    facial: 'Olá, Drª. Letícia! Tenho interesse em tratamentos faciais e gostaria de agendar uma consulta.',
    body: 'Olá, Drª. Letícia! Tenho interesse em tratamentos corporais e gostaria de agendar uma consulta.',
    hair: 'Olá, Drª. Letícia! Tenho interesse em tratamento capilar e gostaria de agendar uma consulta.',
    location: 'Olá, Drª. Letícia! Gostaria de agendar uma consulta na {clinica} ({bairro}).',
  },
};
```

`core/contact/whatsapp.service.ts` gera os links:

- com número: `https://wa.me/<number>?text=<mensagem codificada>` (usa o número do local quando existir, senão o `defaultNumber`);
- sem número: `https://wa.me/?text=<mensagem codificada>` + `console.warn` em desenvolvimento.

Nenhum componente monta o link sozinho. Trocar um número = editar uma linha.

Se houver números diferentes por clínica, o botão flutuante abre um mini-seletor ("Fátima · Aldeota · Dionísio Torres"), acessível por teclado.

Visual nítido e profissional:

- ícone em SVG inline (`fill="currentColor"`, tamanho inteiro em px), nunca PNG/JPG;
- sem `filter: blur`, sem sombra difusa demais e sem `scale` fracionado permanente;
- botão flutuante circular de 56×56 (mobile) / 60×60 (desktop) na cor rosé `#985B58` com ícone branco, sombra sutil, `bottom: calc(20px + env(safe-area-inset-bottom))`, aparece depois do hero e não cobre CTAs;
- hover com leve elevação e rótulo deslizante no desktop ("Agendar consulta");
- sem pulsação agressiva.

Teste em DPR 2 e 3.

`<a target="_blank" rel="noopener">`, `aria-label` claro, área de toque ≥ 44×44px e `data-cta="whatsapp-<local>"`.

## 8. SEO (obrigatório)

- `<html lang="pt-BR">`, um único `<h1>` (ex.: `<h1>` "Saúde da pele e estética médica em Fortaleza", com a assinatura "Saúde da pele, beleza e naturalidade." como título visual ou logo abaixo), hierarquia correta e HTML semântico.
- `SeoService` com title (até ~60 caracteres), description (140–160), canonical, robots e theme-color (`#494831`).
- Title sugerido: `Drª. Letícia Marques | Saúde da Pele em Fortaleza`.
- Description sugerida: "Saúde da pele e estética médica em Fortaleza com a Drª. Letícia Marques (CRM-CE 26541): tratamentos faciais, corporais e capilares. Atendimento em Fátima, Aldeota e Dionísio Torres."
- Open Graph e Twitter Card com `og-image.jpg` (1200×630).
- JSON-LD no SSR:
  - `Physician` (Drª. Letícia Marques, `identifier` CRM-CE 26541, `medicalSpecialty` só com RQE confirmado, `knowsAbout`: saúde da pele, estética médica, preenchimento labial, bioestimulador de colágeno, tratamentos capilares, `sameAs`: Instagram);
  - um `Place`/`MedicalClinic` para cada local de atendimento (Marv Clinic, Clínica Posturale, Via Clinic), com o endereço real (`streetAddress`, `addressLocality: "Fortaleza"`, `addressRegion: "CE"`, `addressCountry: "BR"`, CEP só se informado), ligados à médica (ex.: `Physician.location` ou `hospitalAffiliation`);
  - `MedicalProcedure` para cada tratamento confirmado;
  - `FAQPage` e `WebSite`.
- Sem `AggregateRating`/`Review` e sem campos inventados.
- SEO local: endereços idênticos no site e no schema; mapas com carregamento lazy e "Como chegar" por clínica.
- Palavras-chave naturais: "saúde da pele Fortaleza", "estética médica Fortaleza", "preenchimento labial Fortaleza", "bioestimulador de colágeno Fortaleza", "tratamento capilar Fortaleza", "queda de cabelo Fortaleza" (só se ela tratar), "médica estética Aldeota", "Fátima", "Dionísio Torres".
- Enquanto não houver domínio e dados reais: `noindex, nofollow` controlado por `SITE.launched = false`; `robots.txt` e sitemap sem domínio de exemplo. Ao lançar: `launched = true`.
- Core Web Vitals: LCP < 2,5s, CLS < 0,1, INP < 200ms. Lighthouse ≥ 90 em Performance e ≥ 95 em Acessibilidade, Boas Práticas e SEO (mobile).

## 9. Acessibilidade e LGPD

- WCAG 2.2 AA:
  - siga as regras de contraste da seção 5 (rosé só em texto grande e dourado nunca em texto sobre claro);
  - foco visível e navegação completa por teclado;
  - link "Pular para o conteúdo";
  - `aria-label` no logo do header ("Drª. Letícia Marques, início").
- Menu mobile acessível (`aria-expanded`, trap de foco, fechar com Esc). Abas ou painéis das áreas, seletor de local, carrosséis e FAQ acessíveis por teclado e leitor de tela.
- Respostas do FAQ renderizadas no HTML mesmo fechadas (para SEO).
- Formulário opcional (além do WhatsApp):
  - nome, telefone, área de interesse, local preferido e melhor período, com consentimento LGPD;
  - sem upload de fotos nem histórico clínico;
  - envio desacoplado num `ContactService` com TODO e mensagem de sucesso/erro clara.
- Política de privacidade (dados de saúde e imagem) com texto-base TODO.

## 10. Definição de pronto

- [ ] `npm run build` termina sem erros; o HTML pré-renderizado tem todo o texto, as metatags e o JSON-LD.
- [ ] A paleta do cliente foi aplicada exatamente, respeitando as regras de contraste, e o site tem ritmo (seções em oliva, respiro em branco), sem parecer apagado.
- [ ] As animações são premium, rápidas e fluidas, são destruídas corretamente, respeitam `prefers-reduced-motion`, e nenhuma seção fica vazia sem elas.
- [ ] A hero cabe inteira na tela do celular, e não há eyebrows acima dos títulos.
- [ ] Todos os botões de WhatsApp usam o serviço, estão nítidos e funcionam com e sem número, por área e por local.
- [ ] O favicon foi gerado a partir da logo de `public/`.
- [ ] Nenhum "TODO" ou dado falso aparece na tela, e o `noindex` está ativo até o lançamento.
- [ ] Nada de `src/clone` foi parar no bundle.
- [ ] O texto respeita a seção 6: CRM visível, sem "dermatologista"/"especialista" sem RQE, sem marcas, preço ou promessa.
- [ ] A lista de TODOs foi informada.
