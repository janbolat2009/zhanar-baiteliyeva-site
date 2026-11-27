# Design system

Tokens live in `:root` of `src/assets/css/main.css`. Change a token, not a component.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `--ivory` | `#f8f4ea` | page ground |
| `--paper` | `#fffcf6` | raised panels (filters, details) |
| `--sand` / `--sand-deep` | `#ede4ce` / `#dccfae` | secondary surfaces, rules |
| `--ink` / `--text` | `#0b2b31` / `#1c3237` | headings / body (12:1 on ivory) |
| `--muted` | `#4f6367` | secondary text (5.8:1) |
| `--teal` / `--teal-2` | `#0f3d44` / `#17525a` | navigation, buttons, dark bands |
| `--turq` | `#146c70` | links (at least 4.8:1 on every surface) |
| `--gold` | `#b58e3e` | decorative only: rules, frame, progress |

Publication kinds keep one colour everywhere: journal article turquoise, conference paper gold, book or teaching material dark teal (light ivory on the dark chart).

## Type

- Headings: Alegreya 600, tight tracking. Body: Onest 17px / 1.65. Bibliographic lines never go below 16px.
- Both families were checked glyph by glyph for ә ғ қ ң ө ұ ү һ і.

## Layout and touch

- One container (1180px), fluid gutters, no breakpoints that hide content.
- Radius is 4px for controls and 0 elsewhere; the only pill is the mobile Filters button.
- On touch devices every link, summary and choice is at least 44px tall. Filters become a bottom sheet below 960px.

## Motion

One easing for everything that moves: `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`.

| Where | What | Trigger |
| --- | --- | --- |
| Hero | Name rises word by word out of a mask, then role, lede, actions; portrait wipes up and its gold frame draws | page load |
| Headings | Words rise out of a mask | scroll into view |
| Section dividers | Draw from left to right | scroll into view |
| Research themes, project and monograph | Cascade in | scroll into view |
| Career timeline | Line grows, dates pop in turn | scroll into view |
| Publications by year | Bars grow from the baseline; hover or focus reads out the year | scroll into view, pointer |
| Buttons | Fill sweeps up | hover |
| Theme rows | Gold rule draws, text shifts | hover |
| Publication records | Rise in after a filter change | filter change |
| Page | Reading-progress line, header shadow, cross-document view transition | scroll, navigation |

Rules: every hidden start state is keyed to `.js` or `.reveal-ready`, so the page reads without JavaScript; `prefers-reduced-motion` removes all animation and transitions; only `transform`, `opacity` and `clip-path` animate.
