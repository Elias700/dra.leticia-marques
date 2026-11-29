# PROMPT.md — Landing page da Drª. Letícia Marques

Você vai construir a landing page da Drª. Letícia Marques (Médica — CRM-CE 26541), que atua em saúde da pele e estética médica em Fortaleza – CE, com atendimento em três clínicas, neste projeto Angular + TypeScript.

A cliente precisa se encantar à primeira vista. O site deve ter nível de marca de luxo: fotografia luminosa, tipografia protagonista, a paleta definida aplicada com ritmo e contraste e animações marcantes. Não entregue um site simples: nada de eyebrows acima dos títulos, seções vazias, fotos no lugar errado ou página toda em tons de bege sem contraste.

Antes de tudo, leia o AGENTS.md da raiz e siga todas as regras dele. Se algo deste prompt contradizer o AGENTS.md, o AGENTS.md vence. Na dúvida sobre dados reais, pergunte em vez de inventar. Pare nos pontos marcados com ⏸.

## Contexto

- Profissional: Drª. Letícia Marques, Médica, CRM-CE 26541 (sem RQE informado: ver o AGENTS.md, seção 6).
- Assinatura: "Saúde da pele, beleza e naturalidade."
- Frase de apresentação: "Vem conhecer quem vai cuidar da sua pele e da sua autoestima."
- Áreas: Facial · Corporal · Capilar.
- Tratamentos: preenchimento labial, bioestimulador de colágeno e tratamentos capilares.
- Locais: Marv Clinic (Fátima), Clínica Posturale (Aldeota) e Via Clinic (Dionísio Torres), com endereços completos no AGENTS.md.
- Paleta: definida pelo cliente (AGENTS.md, seção 5). Use exatamente esses valores e as regras de contraste.
- Conceito visual: pele saudável e luz natural (máscaras orgânicas, brilho quente, linhas botânicas douradas).
- Favicon: a partir da logo que está em public/.
- Conversão: agendar consulta pelo WhatsApp, na clínica escolhida (funciona mesmo sem número).
- Referência de movimento: src/clone. Aproveite os efeitos mais impactantes do clone, só o comportamento de movimento, nunca textos, imagens ou identidade.

## Como trabalhar

Siga as fases em ordem, com uma lista de tarefas. Ao fim de cada fase, rode `npm run build` e corrija os erros antes de seguir.

## Fase 0 — Análise, curadoria e perguntas (não escreva código do app ainda)

**Clone:**
- explore src/clone por completo (HTML, CSS, JS e bundles) e identifique as bibliotecas de animação e as versões;
- faça o inventário de cada animação (gatilho, duração, easing, stagger e comportamento no mobile);
- salve em docs/clone-analysis.md a tabela que mapeia cada animação para uma seção do novo site (lista da Fase 2) e para a diretiva Angular correspondente, incluindo onde entram appOrganicMask, appSkinGlow e as linhas botânicas.

**Curadoria das imagens:** abra e veja cada imagem de public/ (não decida pelo nome) e monte docs/curadoria-imagens.md com: arquivo · o que mostra · enquadramento · qualidade · melhor uso no site.
- O hero precisa de uma foto forte e luminosa da Drª. (close ou meio corpo).
- Identifique fotos que representem cada área (facial, corporal, capilar) e fotos das clínicas, se houver.
- Evite repetir o mesmo tipo de foto em seções vizinhas.
- Se faltar uma foto essencial (ex.: imagem para a área capilar ou corporal), diga exatamente qual foto pedir à cliente.

**Logo e favicon:** localize a logo em public/ (formato, símbolo separado, SVG?) e diga como vai gerar o favicon.

**Mockup da paleta:** crie docs/preview-paleta.html (fora do bundle) com um mini-mockup do hero, de uma seção em oliva escuro, de um card e de um botão, aplicando a paleta do cliente com as regras de contraste do AGENTS.md, para eu ver como vai ficar.

⏸ Pare e me mostre o resumo da análise, a curadoria de imagens e o mockup da paleta, com estas perguntas:
- A Drª. tem RQE? Em qual especialidade e qual o número? (Explique por que "dermatologista" ou "especialista" não podem ser usados sem isso.)
- Quais procedimentos entram em cada área (Facial, Corporal, Capilar)?
- WhatsApp (um número só ou um por clínica?), Instagram, dias e horários em cada clínica e CEPs.
- Formação, pós-graduações e trajetória da Drª. (o que pode ser dito).
- Há fotos de antes e depois com autorização das pacientes e sem edição? (Se não, a seção não será criada.)
- Há depoimentos reais?
- Já existe domínio?

## Fase 1 — Base do projeto

- Instale e configure o SSR/prerender (`ng add @angular/ssr`, se faltar) com prerender da rota `/`.
- Exclua src/clone do build e confirme que não está em assets/styles.
- Crie os design tokens com a paleta do cliente (os 7 tokens do AGENTS.md, mais o `--color-accent-text` se for preciso para links pequenos), a tipografia (serifada editorial em oliva + sans em marrom terroso, fontes locais com licença livre), os espaçamentos e tamanhos fluidos com `clamp()` e os easings.
- Crie os dados:
  - site-content.ts: nome, CRM, assinatura e frases preenchidos; WHATSAPP com `defaultNumber: ''`; `SITE.launched = false`;
  - locations.ts: as 3 clínicas com os endereços reais;
  - treatments.ts: as 3 áreas e os tratamentos confirmados;
  - testimonials.ts: `enabled: false`;
  - cases.ts: só se houver antes e depois confirmados.
- Gere o favicon a partir da logo de public/ (AGENTS.md, seção 5).
- Crie o WhatsappService, o whatsapp-button (SVG nítido), o whatsapp-fab (rosé com ícone branco) e o seletor de local (AGENTS.md, seção 7).
- Configure o noindex pela flag launched e garanta que nenhum placeholder aparece na tela.
- Instale as libs de animação que o clone usa e crie ScrollAnimationService + as diretivas, incluindo appOrganicMask, appSkinGlow, appDrawSvg, appTextHighlight e appMagnetic (AGENTS.md, seção 4).

## Fase 2 — Seções (cada uma com composição própria, sem eyebrows)

- **Intro** (≤ 1s, uma vez por sessão): a logo aparece sobre o off-white e uma máscara orgânica se abre revelando o hero. Não atrasa o LCP.
- **Header:**
  - transparente sobre o hero, ganha fundo off-white com blur ao rolar;
  - logo (com aria-label), âncoras (Facial, Corporal, Capilar, Sobre, Onde atendo, Dúvidas) e o CTA "Agendar consulta" (botão rosé, WhatsApp);
  - menu mobile em tela cheia, elegante e acessível.
- **Hero** (tela cheia, cinematográfico):
  - foto luminosa da Drª. com appOrganicMask + appSkinGlow e parallax em camadas;
  - a assinatura "Saúde da pele, beleza e naturalidade." em tipografia grande (oliva, com "naturalidade" em itálico rosé), com reveal por linha/letra;
  - o `<h1>` "Saúde da pele e estética médica em Fortaleza" logo abaixo (sem eyebrow acima);
  - Drª. Letícia Marques — Médica — CRM-CE 26541 na linha de apoio;
  - CTA principal (rosé, WhatsApp) e link secundário "Conheça os tratamentos";
  - no celular, tudo cabe em 100svh.
- **Manifesto** (fundo oliva escuro): texto curto em branco sobre pele saudável em primeiro lugar, naturalidade e cuidado com a autoestima, com as palavras acendendo no scroll e um ramo botânico dourado se desenhando ao lado. Grão sutil e brilho quente no fundo. Sem promessas.
- **Facial · Corporal · Capilar** (a seção-assinatura):
  - no desktop, scroll horizontal em pin, com um painel grande por área: foto com máscara orgânica, nome da área em tipografia gigante, descrição geral informativa, os tratamentos confirmados daquela área (preenchimento labial e bioestimulador no facial; tratamentos capilares no capilar; o corporal conforme a confirmação) e o CTA com a mensagem da área (facial/body/hair);
  - indicador de progresso "01 / 03" e linha dourada acompanhando;
  - no celular, os três painéis em sequência com reveal, ou abas grandes acessíveis.
- **Tratamentos em destaque:**
  - preenchimento labial e bioestimulador de colágeno, cada um com composição própria (ex.: foto grande com parallax + texto sobreposto; lista interativa com troca de imagem no hover);
  - tratamentos capilares com destaque próprio: saúde do couro cabeludo e dos fios, sempre com "a indicação é definida na consulta";
  - textos informativos, nomes genéricos (nunca marcas), sem promessas, marcados `TODO: revisão da Drª.`.
- **Marquee:** faixa em tipografia grande ("Facial · Corporal · Capilar · Saúde da pele · Naturalidade ·") reagindo à velocidade do scroll, em oliva sobre bege ou dourado sobre oliva (texto grande).
- **"Vem conhecer quem vai cuidar da sua pele e da sua autoestima." (Sobre):**
  - essa frase como título da seção, grande, com reveal por linha;
  - retrato da Drª. com appOrganicMask e parallax, numa composição assimétrica com uma moldura de linha dourada;
  - apresentação humana, filosofia (pele saudável, naturalidade, escuta) e formação (TODO, oculta até a confirmação);
  - Drª. Letícia Marques — Médica — CRM-CE 26541 e o RQE somente se confirmado.
- **A consulta, passo a passo:** pin curto com números grandes em contorno dourado que se preenchem (01–04): consulta e escuta → avaliação da pele e diagnóstico → plano de tratamento individual → acompanhamento. Uma linha de progresso acompanha. Sem prazos ou número de sessões inventados.
- **Antes e depois:** somente se houver imagens e confirmação (AGENTS.md, seção 6). Sem isso, não crie a seção.
- **Onde atendo (3 clínicas):**
  - três painéis lado a lado (ou abas acessíveis no celular): Marv Clinic — Fátima, Clínica Posturale — Aldeota e Via Clinic — Dionísio Torres;
  - em cada um: o bairro em tipografia grande, o endereço completo, dias e horários (ocultos até eu informar), mapa com carregamento lazy, botões "Como chegar" (Google Maps e Waze) e WhatsApp com a mensagem location;
  - reveal em stagger e hover com elevação e borda dourada. Sem logos das clínicas.
- **Depoimentos:** somente se `testimonials.enabled` for true, com textos reais.
- **Dúvidas frequentes (FAQ):** 6 a 8 perguntas, em acordeão acessível, com as respostas no HTML mesmo fechadas e schema FAQPage. Exemplos:
  - "O que é bioestimulador de colágeno?"
  - "O preenchimento labial fica natural?"
  - "Quando procurar tratamento para queda de cabelo?"
  - "Os tratamentos doem?"
  - "Como é a primeira consulta?"
  - "Em quais clínicas a Drª. atende?"

  Respostas prudentes, informativas e sem promessas, terminando em "cada caso é avaliado individualmente na consulta". Marque com `TODO: revisão da Drª.`.
- **CTA final** (fundo oliva escuro): a assinatura em tipografia grande (branco, com detalhe dourado), a foto da Drª., botão grande de WhatsApp (rosé, com seletor de clínica se houver números diferentes) e o Instagram (se houver).
- **Footer:**
  - logo, assinatura e Drª. Letícia Marques — Médica — CRM-CE 26541;
  - os 3 locais com endereço, links rápidos, redes, WhatsApp, política de privacidade e ano dinâmico.
- Botão flutuante de WhatsApp (AGENTS.md, seção 7) e página ou modal de Política de Privacidade (LGPD) com texto-base TODO.

## Fase 3 — SEO

Implemente a seção 8 do AGENTS.md:
- SeoService, title e description sugeridos, canonical, Open Graph e Twitter Card;
- JSON-LD no SSR: Physician + um MedicalClinic/Place por local + MedicalProcedure + FAQPage + WebSite, sem avaliações;
- noindex enquanto `launched = false`;
- robots.txt e sitemap sem domínio de exemplo;
- favicons e site.webmanifest.

## Fase 4 — Verificação

- Revise o texto contra o AGENTS.md (seção 6): CRM visível, sem "dermatologista"/"especialista" sem RQE, sem marcas, preço, promessa ou "sua melhor versão".
- Confira que não há eyebrows acima de nenhum título e que nenhum "TODO" aparece na tela (busque no HTML pré-renderizado).
- Confira a paleta: os 7 valores aplicados exatamente, rosé só em texto grande, dourado nunca em texto sobre claro, seções em oliva dando contraste e nenhum trecho com aparência apagada.
- Confira que nenhuma seção fica vazia com o JS desligado, com prefers-reduced-motion e num print de página inteira.
- Teste todos os botões de WhatsApp:
  - sem número, abrem `https://wa.me/?text=...` com a mensagem certa (geral, por área e por clínica);
  - com números de teste, tudo muda junto; depois volte para `''`;
  - confira a nitidez em DPR 2 e 3.
- Teste a hero no celular (375×667, 390×844, 430×932, 360×800) e a responsividade de 320 a 2560px.
- Teste as animações: fluidez a 60 fps, entradas rápidas, o scroll horizontal das áreas, pins curtos, nenhum vazamento e celular sem efeitos pesados.
- Confira o favicon (aba clara e escura, atalho do iPhone e manifest).
- Salve prints de página inteira (desktop 1440px e mobile 390px) em docs/prints/.
- Rode o Lighthouse (mobile): ≥ 90 em Performance e ≥ 95 em Acessibilidade, Boas Práticas e SEO.

## Entrega final

Me envie:
- os prints de página inteira (desktop e mobile);
- a tabela de imagens por seção e como a paleta foi distribuída (quais seções em oliva, bege, off-white e branco);
- as animações usadas por seção (e quais vieram do clone);
- onde trocar os números e as mensagens do WhatsApp e como lançar (`launched = true`, domínio no robots e no sitemap);
- a lista de TODOs: RQE, procedimentos por área, WhatsApp, Instagram, horários e CEPs, formação, antes e depois, depoimentos, domínio, endpoint do formulário e política de privacidade;
- as fotos que devo pedir à cliente para o site ficar ainda melhor;
- os números do Lighthouse;
- próximos passos (ex.: Google Business Profile, páginas dedicadas por área para SEO, link do site na bio do Instagram).
