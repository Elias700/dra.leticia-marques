# Curadoria de imagens — Fase 0

Cada imagem de `public/` foi aberta e analisada visualmente, inclusive composta sobre o off-white `#F2E6D8` para testar o recorte. Todas são **PNG com canal alfa (fundo recortado/transparente)**, o que é ótimo para as máscaras orgânicas e para o brilho quente atrás da figura.

| Arquivo | O que mostra | Enquadramento | Qualidade | Melhor uso no site |
|---|---|---|---|---|
| `Retrato Recortado com Elegância em Borgonha.png` (1184×1328) | A Drª. Letícia, cabelo acobreado na altura dos ombros, blusa vinho, brinco dourado em flor, sorriso leve, olhando para a câmera. Fundo recortado (o halo escuro some sobre fundo claro) | Close / meio corpo, frontal, levemente inclinada | Alta: pele luminosa, nítida, recorte limpo. Tratamento de imagem bem suave e uniforme | **Hero (LCP)** com `appOrganicMask` + `appSkinGlow` sobre gradiente quente. Reaproveitada no **CTA final** (seção distante, enquadramento diferente: só rosto, sobre oliva) |
| `Aplicação de Peeling Facial em Clínica.png` (1142×1378) | A Drª. de jaleco branco aplicando um produto com pincel na testa de uma paciente (touca, luvas, potinho com líquido) | Meio corpo, olhando para baixo | Alta, bem iluminada, recorte limpo | **Inteira: NÃO pode ser usada** (procedimento em andamento, proibido pelo AGENTS.md §5/§6). **Recortada do topo até a altura do colarinho** (≈ y 0–760 px), mostra só o rosto da Drª. concentrada e a gola do jaleco, sem pincel, luvas ou paciente, conforme verificado. Uso proposto: **"A consulta, passo a passo"** (escuta, olhar atento). ⚠️ Depende da sua aprovação |
| `Retrato Ruivo com Chapéu Decorado.png` (1143×1376) | Mulher ruiva com chapéu de palha marrom (contas coloridas), vestido verde estampado, colar com gota, sardas, olhos claros, olhando para o lado, sorrindo | Busto, três-quartos | Alta, pele muito luminosa, luz de sol. Recorte com cabelo bem resolvido | **Não parece ser a Drª.** (olhos claros e sardas; a Drª. tem olhos castanhos). Se for uma modelo/banco de imagens com licença: **painel Facial** ("pele saudável, luz natural") ou **Manifesto**. ⚠️ Preciso confirmar quem é e se há direito de uso |
| `Logo Elegante Dra. Letícia Marques.png` (1774×887) | Monograma "L" vinho entrelaçado com perfil feminino em linha dourada + "DRA. LETÍCIA MARQUES" + "Saúde da Pele e Estética Médica" entre filetes dourados | Horizontal, fundo transparente | Alta resolução, acabamento 3D/metálico. **Só PNG (sem SVG)** | Header (versão compacta), intro, rodapé. Símbolo (L + perfil) para o favicon |

## Distribuição proposta (sem repetir fotos parecidas lado a lado)

| Seção | Imagem | Observação |
|---|---|---|
| Intro | Logo | Sobre off-white |
| Hero | Retrato Borgonha | Máscara orgânica + glow dourado/rosé |
| Manifesto (oliva) | — (só tipografia + ramo botânico) | Respiro visual entre duas seções com foto |
| Áreas › Facial | Retrato com chapéu *(se aprovado)* | Senão: retrato Borgonha só no rosto, com máscara diferente |
| Áreas › Corporal | **FALTA** | Até chegar: composição tipográfica + botânica (sem espaço vazio) |
| Áreas › Capilar | **FALTA** | Idem |
| Tratamentos em destaque | **FALTA** (ver pedidos) | Até chegar: composição tipográfica com linhas botânicas |
| Sobre | Recorte do Peeling (rosto) *(se aprovado)*, senão Borgonha | Moldura dourada assimétrica |
| A consulta | — (números grandes) | — |
| Onde atendo | — (mapas lazy) | Sem logos das clínicas |
| CTA final (oliva) | Retrato Borgonha (close do rosto) | Longe do hero |
| Footer | Logo | — |

Com as fotos atuais, o site fica bonito, mas **com só uma foto "posada" da Drª.**. A lista abaixo é o que mais elevaria o resultado.

## Fotos para pedir à cliente (em ordem de prioridade)

1. **Retrato vertical da Drª. em ambiente claro** (meio corpo, roupa em tom neutro ou off-white, luz natural de janela, fundo claro ou desfocado do consultório). Seria o novo hero, luminoso de verdade, e liberaria o retrato vinho para o "Sobre".
2. **Área Corporal:** foto de detalhe e bem-estar, sem procedimento: ombro/colo/braço com pele iluminada, ou a Drª. em consulta conversando com a paciente (de costas ou sem rosto identificável, com autorização).
3. **Área Capilar:** cabelo saudável em movimento (costas/perfil, sem rosto se preferir) ou a Drª. avaliando o couro cabeludo com dermatoscópio (avaliação, não procedimento).
4. **Detalhes de marca para "Tratamentos em destaque":** close de lábios com aparência natural (sem agulha ou marcas), mãos da Drª. segurando o dermatoscópio ou um frasco **sem marca visível**, texturas (creme, tecido de linho, folhas).
5. **Ambiente:** consultório e recepção de cada clínica (sem logos de terceiros em destaque) para "Onde atendo".
6. **Retrato horizontal 1200×630** (ou mais largo) para a imagem de compartilhamento (`og-image.jpg`).

Formato ideal: JPG ou PNG originais na maior resolução, sem filtros pesados. As versões WebP/AVIF são geradas no build.

## Logo e favicon

- Formato: **PNG transparente 1774×887, sem SVG** e sem símbolo separado.
- O símbolo (L vinho + perfil dourado) ocupa aproximadamente **x 450–1250, y 15–590** (confirmado pelo perfil de alfa); o texto começa em y ≈ 600.
- Plano de geração (Fase 1): recortar só o símbolo → quadrado com respiro → gerar `favicon.ico` (16/32/48), `apple-touch-icon.png` 180 (fundo off-white `#F2E6D8`), `icon-192/512.png`, `icon-maskable-512.png` (símbolo dentro da safe-zone de 80%, fundo off-white) e `site.webmanifest` (`theme_color #494831`, `background_color #F2E6D8`). Ferramenta: `sharp` + `png-to-ico` como **devDependencies** (só para um script `scripts/generate-favicons.mjs`; nada vai para o bundle).
- ⚠️ Em 16×16 o perfil dourado fino tende a sumir e fica quase só o "L". Fica legível, mas **um SVG vetorial do símbolo** (pedir ao designer da logo) daria um favicon mais nítido e permitiria `favicon.svg` com variação para o modo escuro. A logo não será redesenhada.
- Observação de cor: o vinho da logo (~`#8B2335`) é mais saturado que o rosé `#985B58` da paleta. Os dois convivem bem; a logo será usada como está, e o rosé fica nos CTAs.
