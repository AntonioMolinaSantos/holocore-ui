# holocore-ui

A light holographic orb for AI and voice agents. Two modes: **lite**, Canvas
2D with zero dependencies, and **WebGL**, the full hologram on three.js. No
framework required; a React wrapper for those who want it.

Try it in the lab, and read the full guide, at
[github.com/AntonioMolinaSantos/holocore-ui](https://github.com/AntonioMolinaSantos/holocore-ui).

## Install

```bash
npm i holocore-ui          # lite
npm i holocore-ui three    # WebGL too
```

## Use

```js
import { mount } from "holocore-ui/lite";

const orb = mount(document.getElementById("orb"), { theme: "holo", rings: 3 });
orb.update({ level: 0.6 }); // a voice level from 0 to 1, as often as you like
orb.destroy();
```

- `holocore-ui/lite`: the Canvas 2D orb, no dependency.
  Also one file for a CDN: `dist/cdn/holocore-lite.min.js`.
- `holocore-ui/webgl`: `mount(el, { engine: "auto" })`
  draws WebGL where it works and the lite orb elsewhere; `orb.engine` says
  which. Needs `three` (0.170).
- `holocore-ui/react`: `<Holocore theme="holo" level={level} />`,
  the lite orb, with no three. Add
  `webgl={() => import("holocore-ui/webgl")}` for WebGL once it has drawn.

Options: `theme` (`"neutral"`, `"holo"`, `"mono"`, or
`{ preset, core, rim, accent, glow, ground }` in hex), `rings` (0 to 8),
`activity` (`"calm"` or `"busy"`), `level` (0 to 1, smoothed by the orb),
`reducedMotion` (defaults to the visitor's setting). The container needs a
size. The orb never reads the URL and never opens the microphone.

## Tokens

`holocore-ui/tokens` carries the Antonio Molina brand tokens (colour, type,
spacing, radius, shadow) and the Jarvis brand, with a measured WCAG contrast
for every listed text pair:

```js
import { TOKENS, brand, contrast } from "holocore-ui/tokens";
import "holocore-ui/tokens/antonio-molina.css"; // or jarvis.css, tokens.css
```

`brand(name)` throws on an unknown name; `contrast(a, b)` is the WCAG 2.2 ratio
of two hex colours. Tokens only: no mark, wordmark or favicon.

### UI/UX rules in the tokens

Every brand also carries the values its interface rules need, tested so they
cannot drift:

| Token | CSS | The rule it serves |
| --- | --- | --- |
| `motion` | `--motion-instant`, `-fast`, `-base`, `-slow` (0, 120, 200, 320 ms) | The more often a thing is used, the less it animates: daily actions take `instant` or `fast`, rare ones `base` or `slow`. Motion explains a change (a confirmation, an element growing into its detail), never decorates. |
| `ease` | `--ease-standard`, `--ease-emphasis` | `standard` for state changes; `emphasis`, a short overshoot, for a confirmation pulse on the element acted on. |
| reduced motion | every `--motion-*` is `0ms` under `prefers-reduced-motion: reduce` | Reduced motion is respected without any component remembering it. |
| `budget.response` | `--budget-response` (400 ms) | The Doherty threshold. Anything that can take longer shows a loading state, or updates on screen before the server answers. Every motion step stays under it. |
| `target.min` | `--target-min` (44 px) | Touch targets of at least 44 by 44 px; the primary action sits next to what it acts on. |
| `scrim` | `--scrim` | Stage the focus: behind a dialog or sheet, the rest of the screen steps back. |

### Print

The Antonio Molina brand also carries `print`, the values of a document on
paper, emitted as `--print-*`:

| Token | CSS | The rule it serves |
| --- | --- | --- |
| `print.size` | `--print-size-*` (pt): title 25.5, subtitle 12, h2 12.75, h3 11, body 9.4, small 8, label 7.5, header 8, signature 8.5, closing 12 | One scale for every document. Tables, colophon, contents and the running header and footer take `small` or `header`. |
| `print.floor` | `--print-floor-any` (7 pt), `-sentence` (8 pt), `-display` (12 pt) | Nothing under 7 pt, no sentence under 8 pt, the display face never under 12 pt (`print.display` lists the sizes set in it). |
| `print.measure` | `--print-measure` (138 mm), `--print-measure-colophon` (118 mm) | Lines of 45 to 80 characters, never past 90. |
| `print.leading` | `--print-leading-title`, `-body`, `-table` | Tight titles, open body text. |
| `print.line` | `--print-line-hair`, `-rule`, `-strong`, `-band` (px) | Four line weights, from a table cell rule to a panel band. |
| `print.radius` | `--print-radius` (3 px) | The corner of a filled block on paper (a panel, a closing band); never more. |
| `print.page` | `--print-margin-top`, `-side`, `-bottom` (mm) | A4, margins 15, 14 and 16 mm; `@page` cannot read custom properties, so a stylesheet copies them there. |

Paper adds four colours (`rule-strong`, `tint-navy`, `tint-orange`,
`navy-deep`) and a mono face for IDs and file names (`--font-mono`, JetBrains
Mono), with every text pair on white, the tints and `navy-deep` listed and
tested at 4.5:1.

MIT licence.
