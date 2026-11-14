# Typography System

**Concept Direction:** Concept 02 Constructivist (Primary Light + Secondary Warm Charcoal Dark)
**Preserved Specifications:** Confirmed & invariant across both themes.

---

## Typeface Assignments

### 1. Unbounded — Display & Section Titles

```css
font-family: 'Unbounded', sans-serif;
```

**Google Fonts CDN:**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@400;500;600;700;900&display=swap" rel="stylesheet">
```

**Weights loaded:** 400, 500, 600, 700, 900

**Usage:**
- Hero display text (`clamp(3.5rem, 8vw, 7rem)`, weight 700–900)
- Section headings (`clamp(2rem, 4vw, 3rem)`, weight 600)
- Large pull quotes or highlighted statements
- Project numbering labels (`01`, `02`, weight 400)
- Loading terminal title output

**NOT for:**
- Body paragraphs
- Navigation links
- Button labels
- Technical metadata
- Any text under 1.25rem

**Tracking rules:**
- Hero sizes (≥4rem): `letter-spacing: -0.03em`
- Section titles (2–4rem): `letter-spacing: -0.02em`
- Smaller display (1.25–2rem): `letter-spacing: -0.01em`

**Line height:**
- Display text: `line-height: 1.0` to `1.1`
- Section headings: `line-height: 1.1` to `1.2`

---

### 2. Space Grotesk — Body, UI, Navigation

```css
font-family: 'Space Grotesk', sans-serif;
```

**Google Fonts CDN:**
```html
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

**Weights loaded:** 300, 400, 500, 600, 700

**Usage:**
- Body text, paragraphs: 400 / 1.7 line height
- Navigation links: 500
- Button labels: 500–600
- Card descriptions: 400
- Section subtitle lines: 400–500
- Project descriptions: 400
- Skill labels: 400–500
- Subheadings within content: 600
- Form labels and inputs: 400

**NOT for:**
- Primary display headlines (use Unbounded)
- Technical coordinates or code (use JetBrains Mono)

**Tracking:** `letter-spacing: 0` for body text. `letter-spacing: 0.03em` for small-caps labels.

**Line height:**
- Body: `1.7`
- UI labels / nav: `1.4`
- Tight descriptors: `1.5`

---

### 3. JetBrains Mono — Technical Labels, Code, Coordinates

```css
font-family: 'JetBrains Mono', monospace;
```

**Google Fonts CDN:**
```html
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

**Weights loaded:** 400, 500, 600

**Usage:**
- Blueprint coordinate labels (`[01]`, `[X: 21.146°N]`)
- Technical metadata (CGPA: 7.2, Status: active)
- Code snippets or inline `code` elements
- Terminal output lines (loading sequence)
- Skill version labels (`v3.11`, `v17`)
- HTB path / certification identifiers
- Footer version string
- Navigation coordinates prefix

**NOT for:**
- Body paragraphs
- Headings
- Project titles (use Unbounded for those)

**Tracking:** `letter-spacing: 0.08em` to `0.1em`
**Font feature settings:** `"liga" 0, "calt" 1` (disable ligatures in code, keep contextual alternates)

---

## Combined Font Loading (Optimized)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@400;600;700;900&family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

---

## Type Scale Reference

| Name | Size | Weight | Font | Line-height | Usage |
|---|---|---|---|---|---|
| `hero` | `clamp(3.5rem, 8vw, 7rem)` | 900 | Unbounded | 1.0 | Hero display name |
| `hero-sub` | `clamp(1rem, 2vw, 1.5rem)` | 400 | Space Grotesk | 1.4 | Hero descriptor |
| `section-title` | `clamp(2rem, 4vw, 3rem)` | 700 | Unbounded | 1.1 | Section headings |
| `section-label` | `0.75rem` | 500 | JetBrains Mono | 1.4 | Overline / category label |
| `card-title` | `1.25rem` | 600 | Unbounded | 1.2 | Project/card titles |
| `body-lead` | `1.125rem` | 400 | Space Grotesk | 1.7 | Lead paragraph |
| `body` | `1rem` | 400 | Space Grotesk | 1.7 | Standard body |
| `body-sm` | `0.875rem` | 400 | Space Grotesk | 1.6 | Metadata, secondary |
| `label` | `0.75rem` | 500 | Space Grotesk | 1.4 | UI labels, tags |
| `mono-label` | `0.75rem` | 400 | JetBrains Mono | 1.4 | Technical coordinates |
| `mono-code` | `0.875rem` | 400 | JetBrains Mono | 1.6 | Code inline |
| `nav-link` | `0.875rem` | 500 | Space Grotesk | 1.0 | Navigation items |

---

## Responsive Typography

All display text uses `clamp()` to scale fluidly between mobile and desktop.

```css
/* Hero */
font-size: clamp(2.5rem, 7vw, 6.5rem);

/* Section title */
font-size: clamp(1.75rem, 4vw, 3rem);

/* Body — no clamp, fixed rem */
font-size: 1rem; /* 16px base */
```

---

## Hierarchy in Context

```
[Section overline in JetBrains Mono — small, wide-tracked, cobalt]
[Section title in Unbounded — large, tight-tracked, primary text]
[Lead paragraph in Space Grotesk — slightly larger, 1.7 line height]
[Body text in Space Grotesk — 1rem, secondary text color]
[Metadata/coordinates in JetBrains Mono — small, muted]
```

---

## Reduced Motion

Typography animations (letter reveals in loading, stagger fades on scroll) must respect:

```css
@media (prefers-reduced-motion: reduce) {
  /* Disable all character-stagger animations */
  /* Disable scroll-triggered type transitions */
  /* Keep static text visible at full opacity from the start */
}
```
