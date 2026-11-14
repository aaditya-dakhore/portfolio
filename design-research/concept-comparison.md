# Phase 2 — Concept Comparison

Three fully interactive browser prototypes. Open each file directly in your browser and experience them before reading this document.

| Concept | File |
|---|---|
| 01 · The Architectural Ledger | `concepts/concept-01/index.html` |
| 02 · The Cobalt Constructivist | `concepts/concept-02/index.html` |
| 03 · The Midnight Cryptographer | `concepts/concept-03/index.html` |

> **Tip:** To re-trigger the loading animation, run `sessionStorage.clear()` in the browser console and refresh.

---

## Concept 01 — The Architectural Ledger

### Visual Identity
Warm, editorial, structural. Feels like a well-designed engineering journal or a Bauhaus-era publication. Light parchment `#f5efe6` sections alternate with deep soot `#121110` dark sections — the contrast is dramatic but human. Handwritten Caveat annotations in the margins give it personality and make it feel genuinely authored.

### Typography System
| Role | Typeface | Weight |
|---|---|---|
| Display / Hero | Syne | 800 ExtraBold |
| Body / UI | Instrument Sans | 400 / 600 |
| Annotations / Lab notes | Caveat | 400 / 600 |

The triple-typeface stack creates clear hierarchy: bold geometric display, clean humanist body, loose handwritten notes. Feels personal without being informal.

### Color System
- Light: `#f5efe6` parchment · `#1c1917` ink · `#78716c` muted
- Dark: `#121110` soot · `#d6cec2` bone
- Accents: `#e05338` terracotta · `#eab308` amber

### Loading Experience
Letters of "AADITYA" assemble one by one with a 150ms stagger. Each letter slides up from below (`translateY`) and fades in. No spinner, no fake progress. Total ~1.5s, then a clean fade-out. Skipped on return visits (sessionStorage).

### Key Animation
**Three-row CSS-only horizontal marquee** in the Skills section — alternating directions, different speeds. Zero JS. Typographic texture, not a flashy effect. Project ledger entries also slide in from the left on scroll-enter via IntersectionObserver.

### Strengths
- Most human-feeling of the three — genuinely personal
- Caveat handwriting in the Lab section is a strong differentiator
- Warm palette is rare in developer portfolios
- Highest accessibility and readability

### Weaknesses
- May feel less "technical" to cybersecurity recruiters at first glance
- Syne is distinctive but not as expressive as the Parabole/Rechabite reference
- Alternating light/dark sections require careful content balancing

---

## Concept 02 — The Cobalt Constructivist

### Visual Identity
Swiss grid, Bauhaus modernism, industrial precision. Light bleached-paper canvas with a subtle blueprint grid texture. Bold cobalt and orange accents used sparingly. Feels like a cross between a technical specification document and a Constructivist poster.

### Typography System
| Role | Typeface | Weight |
|---|---|---|
| Headlines only | Anton | 400 (inherently heavy) |
| Body / UI | Space Grotesk | 300–700 |
| Code / coordinates / labels | JetBrains Mono | 400–600 |

### Color System
- Canvas: `#faf9f6` off-white · `#0a0a0a` ink · `#6b6560` muted
- Blueprint grid: `#e5e2db` (subtle texture)
- Accents: `#1d4ed8` cobalt · `#f95738` international orange

### Loading Experience
Blueprint grid lines draw themselves across the viewport using animated `clip-path`. Then Aaditya's name snaps into place (Anton, all-caps) with a scale-from-left transition. Feels like a technical drawing being rendered. ~2s, skipped on return visits.

### Key Animation
**Horizontal sticky scroll for projects.** The projects section is pinned — scroll DOWN and project cards move LEFT, like turning pages on a blueprint table. A `01 / 04` progress counter updates. Most technically interesting interaction of the three.

### Strengths
- Most technically impressive interaction (horizontal sticky scroll)
- Highest readability (light background, clean grid)
- Blueprint coordinate notation adds wit (coordinates of Maharashtra easter egg)
- Professional — would impress in a job application

### Weaknesses
- Harder to personalize further; the grid system is visually dominant
- Light background may feel less dramatic
- The scroll interaction may confuse some visitors until they discover it
- Anton is impactful but limited to headlines

---

## Concept 03 — The Midnight Cryptographer

### Visual Identity
Deep, warm darkness. Sophisticated night-time editorial interface. Basalt `#0b0c0e` — not pure black, not cold corporate dark mode, but warm and mineral. Bone-white text. Vermillion used very sparingly. The frosted glass nav pill floats as the page's visual signature.

### Typography System
| Role | Typeface | Weight |
|---|---|---|
| Display / Section titles | Unbounded | 400–900 |
| Body / readable text | Plus Jakarta Sans | 300–600 |
| Technical labels / tags | Space Grotesk | 300–500 |

### Color System
- Canvas: `#0b0c0e` basalt · `#15181e` surface · `#252932` border
- Text: `#ede8df` bone · `#8c929d` muted
- Accents: `#fe2902` vermillion · `#e8ff3b` citron
- Glass: `rgba(255,255,255,0.04)` + `backdrop-filter: blur(20px)`

### Loading Experience
"AADITYA" letters appear character by character with upward motion + fade (80ms stagger). After the name assembles, the entire loader glides upward and exits, revealing the page already rendered behind it. Smoothest loading of the three.

### Key Animation
**Fixed vertical scroll-progress rail** on the right side of the viewport. As you scroll, vermillion fills the rail top-to-bottom. Section markers with labels appear at the correct scroll percentages; active label highlights in vermillion. Project entries stagger-fade in on viewport entry. The 🐧 Tux nod in the hero connects to the tux-pet-js project identity.

### Strengths
- Most visually striking — strongest "wow" on first load
- Frosted glass nav pill is immediately distinctive
- Warm dark palette avoids every dark-portfolio cliché
- Vermillion from The Rechabite research adds meaning
- Scroll rail is functional UX + a design element

### Weaknesses
- Dark background requires careful accessibility/contrast work
- Unbounded is expressive but less adventurous than Syne or Parabole
- May be dismissed as "just another dark portfolio" before scrolling
- Glass effect is subtle on lower-quality displays

---

## Head-to-Head Comparison

| | 01 · Ledger | 02 · Constructivist | 03 · Cryptographer |
|---|---|---|---|
| **Background** | Parchment + soot | Bleached paper | Deep basalt |
| **Display font** | Syne 800 | Anton | Unbounded |
| **Body font** | Instrument Sans | Space Grotesk | Plus Jakarta Sans |
| **Third font** | Caveat (handwriting) | JetBrains Mono | Space Grotesk |
| **Accent colors** | Terracotta + Amber | Cobalt + Orange | Vermillion + Citron |
| **Loading** | Letter assembly (stagger up) | Blueprint lines drawing | Letter assembly (loader exits up) |
| **Key animation** | CSS marquee ticker | Horizontal sticky scroll | Scroll progress rail |
| **Most personal** | ★★★★★ | ★★★ | ★★★★ |
| **Most striking** | ★★★ | ★★★★ | ★★★★★ |
| **Most readable** | ★★★★★ | ★★★★★ | ★★★★ |
| **Most technical** | ★★★ | ★★★★★ | ★★★★ |

---

## Questions to Guide Your Decision

1. **Audience:** Internship recruiters? Open-source community? Cybersecurity practitioners? All three?
2. **First impression:** Warm and human (01), precise and professional (02), or striking and distinctive (03)?
3. **Light or dark?** Concept 02 is the only fully light concept. 01 and 03 use dark sections.
4. **Which animation do you want to build on?** Marquee (01) is expandable. Horizontal scroll (02) is most technically interesting. Progress rail (03) is most useful.
5. **Which typography excites you most?** Syne+Caveat (01), Anton+JetBrains Mono (02), or Unbounded+Plus Jakarta Sans (03)?

---

> When you've decided, say which concept you want to pursue and what you'd like to change. We'll move to Phase 3: Design System.
