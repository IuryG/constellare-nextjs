# Constellare — recriação em Next.js

Recriação de alta fidelidade (visual e de interação) do site
`https://thoughtful-hiring-774682.framer.app`, feita em **Next.js 16 (App Router)**,
**TypeScript**, **Tailwind CSS v4** e **Framer Motion**.

**No ar:** https://constellare.vercel.app

![Constellare](docs/captura.jpg)

O conteúdo está em **português do Brasil** (decisão do cliente, não do original).
Preços em US$ e o endereço em Nova York foram mantidos porque o hotel fica lá —
localizar a moeda mudaria o significado, não a língua.

```bash
npm install
npm run dev      # http://localhost:3111 (ver .claude/launch.json)
npm run build
```

## Como as animações foram reproduzidas

As curvas não foram estimadas a olho: elas saíram do próprio runtime da Framer no
site de referência (`window.__framer__appearAnimationsContent`) e de medições
quadro a quadro dos valores computados durante a rolagem.

| Elemento | Origem | Valores |
| --- | --- | --- |
| Menu (entrada) | appear data | `opacity 0.001→1`, `y −85→0`, spring `duration 2 · bounce 0.2 · delay 0.4` |
| Selo e parágrafo do hero | appear data | `y 40→0` sem fade, spring `duration 1 · bounce 0.2` |
| Marca d'água do hero | appear data | `opacity 0.001→1`, `y 100→0`, spring `duration 2 · bounce 0.2 · delay 0.4` |
| Blocos que entram na rolagem | medição | `opacity 0→1`, `y 40→0`, spring `duration 1 · bounce 0.2` |
| Assinatura do rodapé | appear data | `opacity 0.001→1`, `y 36→0`, spring, `delay 0.1` |

Essas constantes ficam centralizadas em [`src/lib/motion.ts`](src/lib/motion.ts) e
são consumidas pelos primitivos `Reveal` / `Appear`.

### Animações ligadas à rolagem

- **Hero fixo** — a seção é `sticky` e o resto da página passa por cima dela.
  Enquanto isso ela sobe a **1/10 da velocidade do scroll** e some de forma
  linear entre `scrollY 450` e `1800`. Ambos foram medidos no original
  (`translateY = −scrollY/10`).
- **Texto de Our Philosophy** — cada palavra acende de `opacity 0.15` para `1`
  conforme o bloco cruza a tela (`ScrollTextReveal`).
- **Traço decorativo** — o mesmo `path` do original (12727.5 de comprimento),
  desenhado por `pathLength` durante a rolagem. A janela visível corresponde ao
  trecho `0.758→1` do traço, daí o mapeamento começar em `0.74`.
- **Parallax das imagens** — `ParallaxFrame` desloca a foto ±20px dentro da
  moldura e dissolve uma cortina dourada na entrada.

### Interações

- **Botão dourado** (`PrimaryButton`) — círculo creme que se expande e preenche a
  pílula, texto substituído por uma cópia escura deslizando para cima e seta
  trocada por uma segunda seta que entra pela esquerda. É a coreografia que a
  Framer monta com os nós `Filler`, `Arrow 1/2` e `Text 1/2`.
- **How We Host** — carrossel que avança sozinho a cada 6s com barra de
  progresso na linha do item ativo; hover, clique e foco selecionam um item e
  pausam o avanço.
- **Depoimentos** — seletor de avatares com troca em crossfade.
- **FAQ** — acordeão com altura animada e chevron que gira.
- **Follow** — as três fotos usam `perspective: 1200px` com
  `translateZ(-300px) rotate(±10deg) rotateY(∓40deg)`, exatamente como no
  original; o ícone do Instagram entra em escala no hover.

### `prefers-reduced-motion`

Respeitado em duas camadas: `MotionConfig reducedMotion="user"` na raiz e
verificações explícitas de `useReducedMotion` em cada seção, que renderizam o
estado final sem deslocamento, parallax ou desenho de traço.

## Tipografia em pt-BR

Traduzir o texto reabre um problema que o original em inglês não tinha: em
português o acento de uma linha pode encostar no descendente da linha de cima.
As entrelinhas foram calculadas a partir das métricas reais das fontes, medidas
com `canvas.measureText`:

| Fonte | Acento mais alto | Descendente mais fundo | Entrelinha mínima |
| --- | --- | --- | --- |
| Crimson Text 600 | `Á` 0.85em | `g` 0.23em | **1.08em** |
| DM Sans 500/600 | `Á` 0.95em | `ç` 0.27em | **1.22em** |

Por isso `--text-display` saiu de 1.10 (que dava 0.02em de folga, ou seja,
encostando) para 1.18, `--text-title` de 1 para 1.16, `--text-heading` para 1.24
e `--text-card` para 1.30. O ritmo de 30px dos links do rodapé foi mantido
trocando entrelinha 18px + 12px de intervalo por 26px + 4px.

Duas armadilhas que valem registro:

- A máscara do botão dourado tinha 16px de altura para um texto de 15px, e
  cortava a cauda do `ç`. Passou para 19px sem alterar a distância do deslize.
- O rodapé só monta as quatro colunas a partir de um breakpoint próprio
  (`--breakpoint-wide: 85rem`), porque os rótulos em pt-BR são mais largos e
  a partir de `lg` as colunas espremiam a ponto de quebrar os links em duas
  linhas. Precisa ser um breakpoint **nomeado**: o Tailwind emite os variantes
  `min-[…]` antes dos nomeados, então um `min-[1360px]:` perderia para o `sm:`.

Ambas as fontes têm os glifos acentuados de verdade — conferido comparando a
largura de `A` e `Á` no canvas, o mesmo teste que pegou a Bayon em outro projeto.

## Design tokens

Extraídos do site de referência e declarados em
[`src/app/globals.css`](src/app/globals.css):

| Token | Valor | Uso |
| --- | --- | --- |
| `--color-cream` | `#F4F0E6` | fundo da página |
| `--color-gold` | `#8C6D3F` | cor de destaque, títulos, rodapé |
| `--color-ink` | `#57503F` | texto corrido |
| `--color-espresso` | `#260E01` | texto de apoio (usado a 70–75%) |
| `--color-shell` | `#FAF6F2` | cartões sobre imagem |

Tipografia: **Crimson Text** (títulos) e **DM Sans** (texto), carregadas por
`next/font`. A escala é fluida em `clamp()` e atinge no desktop exatamente os
valores do original (56 / 48 / 32 / 28 / 22 / 18 / 15px).

### Marca d'água tipográfica

O original usa o recurso de "texto que preenche a largura" da Framer, montado em
SVG. Aqui isso é texto real: um container com `container-type: inline-size` e
`font-size: calc(100cqw / 4.1105)` — o divisor é a razão largura/corpo de
"Constellare" em Crimson Text com `letter-spacing: -0.03em`. `line-height` e
`margin-bottom` negativos recortam a caixa de linha até a altura real dos glifos.
O resultado bate com o original dentro de 2px.

## Responsividade

Sem largura fixa na raiz, tudo em `clamp()`, grades 3→2→1 coluna, menu
hambúrguer abaixo de `lg` e alvos de toque de no mínimo 44px. Conferido sem
rolagem horizontal, sem texto cortado e sem colisão de acentos em
**1600, 1440, 1360, 1280, 1100, 900, 768, 600 e 390px**.

## Estrutura

```
src/
  app/            layout, página e tokens
  components/
    sections/     uma seção por arquivo (Nav, Hero, Philosophy, …)
    ui/           primitivos reutilizáveis (Reveal, PrimaryButton, …)
  lib/
    motion.ts     springs e variantes compartilhadas
    content.ts    todo o texto e os dados do site
public/
  img/ video/     mídia baixada do site de referência
```

> Os vídeos foram reencodados (1920p e 1600p, CRF 26) para 1.2MB e 680KB.
