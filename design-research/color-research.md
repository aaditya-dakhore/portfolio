# Color Research & Chromatic Palette Strategy
**Phase 1: Color Systems, Contrast Ratios & Palette Formulations**  
**Project:** Aaditya Dakhore Portfolio  
**Date:** November 2026

---

## 1. Forensic Palette Breakdown from References

### A. The Rechabite — Vivid Festival Spectrum
The Rechabite avoids monotonous dark themes by establishing high-energy chromatic blocks that frame content in distinct zones:

```css
/* Exact HEX values extracted from The Rechabite */
--color-light-black:    #0f0f0f; /* Deep neutral dark base */
--color-red-hot:        #fe2902; /* Punchy high-voltage vermillion */
--color-peachy:         #ff8f5f; /* Warm peach pairing */
--color-hello-yellow:   #ffe71c; /* Vivid canary yellow */
--color-hot-pink:       #ff5598; /* Electric magenta-pink */
--color-blue-skies:     #007ad8; /* Pure royal cerulean */
--color-real-teal:      #00ddb9; /* Crisp mint/teal */
--color-witchy-purple:  #813d9a; /* Deep violet */
--color-orange:         #ff6f00; /* Amber hazard orange */
```
* **Application Technique:** Rather than using color purely as subtle text links, The Rechabite uses full-bleed section banners and rubberband footer strips to demarcate areas of the experience.

---

### B. Jaspreet Singh — Warm Parchment & Stone Organics
Jaspreet Singh solves the "cold developer screen" problem through warm, tactile hues:

```css
/* Key discovered values */
--canvas:       #0a0a09; /* Warm organic charcoal (not cold #000000) */
--text-body:    #b7ab98; /* Warm sand/parchment text */
--text-heading: #f4efe6; /* Antique linen white */
--border-subtle:#24221f; /* Warm earth divider */
--accent-amber: #e5983b; /* Ochre / burnished gold */
--accent-sage:  #789d78; /* Soft field green */
```
* **Why It Works:** Standard white-on-black (`#ffffff` on `#000000`) creates optical fatigue and stark contrast vibration. Warm sand (`#b7ab98`) feels like a physical book or quality printed magazine.

---

### C. Boolean Sequence — High-Voltage Modernist Duo
```css
/* High-contrast art-direction */
--canvas: #ffffff; /* Crisp bleached paper */
--ink:    #0000ff; /* Electric hyper-cobalt */
--signal: #ff0000; /* Pure warning red */
```
* **Why It Works:** Pure International Typographic Style (Swiss style) translated into digital generative art. No gradients, no dropshadows, pure optical contrast.

---

### D. Wodniack — Burgundy / Oxblood Depth
```css
--canvas:  #160000; /* Deep black steeped in wine/oxblood */
--accent:  #f40c3f; /* Searing crimson */
--cream:   #fff0eb; /* Rosewater tinted cream */
--shadow:  #540000; /* Tinted ambient shadow */
```
* **Why It Works:** Demonstrates that dark mode can have emotional warmth and temperature rather than defaulting to cold zinc/gray.

---

### E. Negative Boundary: Nawaz Muztaba (What to Reject)
```css
/* Stereotypical Hacker Palette — DO NOT USE */
--bg:        #06111b; /* Default navy-black */
--neon-cyan: #00f0ff; /* Generic glowing cyan */
--matrix:    #00ff66; /* Glowing matrix green */
```
* **Verdict:** Cheapens technical credibility. It screams amateur "hacker simulator" rather than serious software engineer and security analyst.

---

## 2. Three Distinct Chromatic Systems for Aaditya's Directions

Aaditya requested exploring combinations of **light and dark sections** without defaulting to monotone black or neon tropes. Here are three genuinely distinct palettes:

---

### Palette System 01: "The Architectural Ledger"
*(Warm Editorial Stone + Deep Ink Black + Terracotta & Amber Accents)*  
Inspired by: Jaspreet Singh + The Rechabite's warm tones.

| Token | Hex Code | Role | Context |
| :--- | :--- | :--- | :--- |
| **`canvas-light`** | `#f5efe6` | Section Background | Warm archival parchment for Hero / About |
| **`canvas-dark`** | `#121110` | Section Background | Deep soot black for Projects & HTB Labs |
| **`text-ink`** | `#1c1917` | Primary Dark Text | High contrast on parchment |
| **`text-parchment`**| `#d6cec2` | Primary Light Text | Warm, soft text on soot black |
| **`accent-terracotta`**| `#e05338` | Primary Accent | Section badges, buttons, active states |
| **`accent-amber`** | `#eab308` | Secondary / Alert | HTB milestone chips, progress ticks |
| **`border-hairline`**| `rgba(28, 25, 23, 0.12)` / `rgba(245, 239, 230, 0.12)` | Structure | Delicate 1px structural dividing rules |

---

### Palette System 02: "The Cobalt Constructivist"
*(Bleached Paper White + Stark Ink + Electric Cobalt & International Orange)*  
Inspired by: Boolean Sequence + The Rechabite's `Gosha Sans` / `ss01` technical spirit.

| Token | Hex Code | Role | Context |
| :--- | :--- | :--- | :--- |
| **`canvas-base`** | `#faf9f6` | Clean Canvas | Crisp gallery off-white |
| **`canvas-terminal`**| `#0d1117` | Contrast Card | Deep obsidian for technical logbook |
| **`ink-heavy`** | `#0a0a0a` | Headline & Structure | Bold typography and high-density borders |
| **`electric-blue`** | `#1d4ed8` | Primary Accent | Interactive hyperlinks, active states, focus rings |
| **`signal-orange`** | `#f95738` | Accent Pop | Critical security badges, HTB pwned indicators |
| **`grid-line`** | `#e5e2db` | Layout Grid | Technical blueprint background rules |

---

### Palette System 03: "The Midnight Cryptographer"
*(Deep Ink Canvas + Warm Bone Text + Electric Vermillion & Acid Citron)*  
Inspired by: The Rechabite's `#fe2902` & `#ffe71c` + Wodniack's atmosphere.

| Token | Hex Code | Role | Context |
| :--- | :--- | :--- | :--- |
| **`canvas-void`** | `#0b0c0e` | Main Canvas | Deep basalt night with slate undertone |
| **`canvas-surface`**| `#15181e` | Card Surface | Elevated structural containers |
| **`text-bone`** | `#ede8df` | Primary Typography | Clean, unbleached bone white |
| **`text-muted`** | `#8c929d` | Secondary Meta | File sizes, hashes, dates, tech stacks |
| **`accent-vermillion`**| `#fe2902` | Rechabite Accent | Primary CTA, hover highlights, security tags |
| **`accent-citron`** | `#e8ff3b` | Ticker / Marquee | High-visibility telemetry indicators |
| **`glass-tint`** | `rgba(21, 24, 30, 0.72)` | Floating Nav | Frosted glass backdrop with specular edge |
