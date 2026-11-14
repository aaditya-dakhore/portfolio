# Color System — Dual Theme (Concept 02 Core + Warm Charcoal)

**Status:** Phase 3 Revision Approved  
**Primary / Default Theme:** Concept 02 Light Mode (`#faf9f6` canvas, `#0a0a0a` ink, `#1d4ed8` cobalt, `#f95738` orange)  
**Secondary Theme:** Warm Dark Charcoal (`#161615` canvas, `#21211f` surface, `#4f8ff7` cobalt, `#f95738` orange)

---

## 1. Executive Summary & Design Principle

The primary personality of Aaditya Dakhore's portfolio is **Concept 02: The Cobalt Constructivist**. It celebrates the Bauhaus and Swiss-grid aesthetic with a crisp, bleached-paper canvas, stark ink typography, precise blueprint grid lines, electric cobalt blue, and international orange.

The secondary theme is an authentic **Warm Charcoal / Graphite** dark mode. It avoids the cold, corporate blue-black shades (such as `#0d1117`) in favor of rich, mineral graphite tones (`#161615`) with warm neutral undertones that preserve the warmth of Concept 02.

---

## 2. Palette Comparison: Light vs. Dark

| Token Name | Light Theme (Default / Primary) | Dark Theme (Warm Charcoal) | Purpose & Usage |
|---|---|---|---|
| `--canvas` | `#faf9f6` (warm bleached paper) | `#161615` (warm dark charcoal) | Main page background |
| `--surface` | `#ffffff` (pure white) | `#21211f` (warm graphite) | Card surfaces, container panels |
| `--surface-raised` | `#f3f1ec` (warm pale gray) | `#2a2a28` (elevated graphite) | Hover cards, dropdowns, titlebars |
| `--border` | `#e5e2db` (blueprint line gray) | `#363532` (charcoal border) | Component borders, card frames |
| `--border-subtle` | `#edeae3` (subtle dividing line) | `#2b2a28` (faint separator) | Dividers, subtle module lines |
| `--text` | `#0a0a0a` (stark ink) | `#f4f3ef` (warm bone white) | Primary headings, body copy |
| `--text-secondary` | `#6b6560` (warm graphite) | `#a4a29a` (warm stone gray) | Subtitles, descriptions, metadata |
| `--text-muted` | `#9e9891` (muted stone) | `#686660` (charcoal muted) | Overline coordinates, inactive dots |
| `--cobalt` | `#1d4ed8` (electric cobalt) | `#4f8ff7` (accessible cobalt glow) | Primary interactive accent, active tabs |
| `--cobalt-bright` | `#2563eb` (vibrant cobalt) | `#70a6fa` (light sky cobalt) | Hover states for links & buttons |
| `--cobalt-dim` | `rgba(29, 78, 216, 0.08)` | `rgba(79, 143, 247, 0.15)` | Tinted tags, badge fills, subtle glow |
| `--cobalt-border` | `rgba(29, 78, 216, 0.30)` | `rgba(79, 143, 247, 0.40)` | Active borders, focused inputs |
| `--orange` | `#f95738` (international orange) | `#f95738` (international orange) | Secondary accent, primary CTA button |
| `--orange-dim` | `rgba(249, 87, 56, 0.10)` | `rgba(249, 87, 56, 0.15)` | Orange tag background, active indicator |
| `--orange-border` | `rgba(249, 87, 56, 0.35)` | `rgba(249, 87, 56, 0.40)` | Featured card border, warning tag |
| `--grid-color` | `rgba(229, 226, 219, 0.8)` / `#e5e2db` | `rgba(244, 243, 239, 0.06)` | Blueprint grid & CursorGrid baseline |

---

## 3. Light Theme (Original Concept 02) — Exact Specifications

The light mode is restored verbatim from the original Concept 02:

```css
:root, [data-theme="light"] {
  --canvas: #faf9f6;
  --surface: #ffffff;
  --surface-raised: #f3f1ec;
  --border: #e5e2db;
  --border-subtle: #edeae3;

  --text: #0a0a0a;
  --text-secondary: #6b6560;
  --text-muted: #9e9891;

  --cobalt: #1d4ed8;
  --cobalt-bright: #2563eb;
  --cobalt-dim: rgba(29, 78, 216, 0.08);
  --cobalt-border: rgba(29, 78, 216, 0.30);

  --orange: #f95738;
  --orange-dim: rgba(249, 87, 56, 0.10);
  --orange-border: rgba(249, 87, 56, 0.35);

  --grid-line: #e5e2db;
  --grid-glow: rgba(29, 78, 216, 0.35);

  --glass-bg: rgba(250, 249, 246, 0.82);
  --glass-border: rgba(10, 10, 10, 0.08);
  --glass-shadow: 0 12px 36px rgba(10, 10, 10, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9);
}
```

### Contrast Analysis (Light Mode)
- **Primary Text (`#0a0a0a`) on Canvas (`#faf9f6`)**: **18.6:1** (WCAG AAA Pass ✅)
- **Secondary Text (`#6b6560`) on Canvas (`#faf9f6`)**: **4.9:1** (WCAG AA Pass ✅)
- **Cobalt (`#1d4ed8`) on Canvas (`#faf9f6`)**: **6.1:1** (WCAG AA Pass ✅)
- **International Orange (`#f95738`)**: Used for bold accent strokes, borders, and CTA buttons with white text (`#ffffff` text on `#f95738` is **3.5:1** for large/bold text, or dark `#0a0a0a` text on `#f95738` is **5.8:1** ✅).

---

## 4. Dark Theme (Warm Dark Charcoal) — Exact Specifications

The dark mode uses neutral warm graphite and carbon, with an adjusted electric cobalt value designed to maintain high readability and electric punch on dark surfaces:

```css
[data-theme="dark"] {
  --canvas: #161615;
  --surface: #21211f;
  --surface-raised: #2a2a28;
  --border: #363532;
  --border-subtle: #2b2a28;

  --text: #f4f3ef;
  --text-secondary: #a4a29a;
  --text-muted: #686660;

  --cobalt: #4f8ff7;
  --cobalt-bright: #70a6fa;
  --cobalt-dim: rgba(79, 143, 247, 0.15);
  --cobalt-border: rgba(79, 143, 247, 0.40);

  --orange: #f95738;
  --orange-dim: rgba(249, 87, 56, 0.15);
  --orange-border: rgba(249, 87, 56, 0.40);

  --grid-line: rgba(244, 243, 239, 0.06);
  --grid-glow: rgba(79, 143, 247, 0.50);

  --glass-bg: rgba(33, 33, 31, 0.82);
  --glass-border: rgba(244, 243, 239, 0.10);
  --glass-shadow: 0 16px 40px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
```

### Contrast Analysis (Dark Mode)
- **Primary Text (`#f4f3ef`) on Canvas (`#161615`)**: **15.6:1** (WCAG AAA Pass ✅)
- **Secondary Text (`#a4a29a`) on Canvas (`#161615`)**: **6.2:1** (WCAG AA Pass ✅)
- **Cobalt Variant (`#4f8ff7`) on Canvas (`#161615`)**: **5.7:1** (WCAG AA Pass ✅)
  *(Note: Original `#1d4ed8` on `#161615` produces only 2.9:1, failing accessibility. The tonal shift to `#4f8ff7` preserves the electric blue hue with full WCAG AA compliance).*
- **International Orange (`#f95738`) on Canvas (`#161615`)**: **5.0:1** (WCAG AA Pass ✅)

---

## 5. Usage & Semantic Mapping Rules

1. **Hierarchy & Background Separation:**
   - Always place cards on `--surface`, never flat without borders on `--canvas`.
   - Modals and raised dropdowns use `--surface-raised`.
2. **Accent Roles:**
   - **Cobalt (`--cobalt`)**: Used for navigation active state indicator, section markers, progress fills, coordinates in JetBrains Mono, and focus outlines.
   - **International Orange (`--orange`)**: Reserved for primary CTAs ("Get in Touch", terminal prompt cursor, status dots, featured project callouts).
   - **No Gradient Blends**: Do NOT mix cobalt and orange into a gradient fill. They are constructivist accents that sit side-by-side with sharp geometric clarity.
3. **Blueprint Grid:**
   - Light mode uses crisp `#e5e2db` grid lines (subtle, 40px × 40px).
   - Dark mode uses `rgba(244, 243, 239, 0.06)` grid lines (understated, non-glaring).
