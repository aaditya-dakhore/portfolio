# Typography Research & Typeface Investigation
**Phase 1: Deep Font Inspection, Forensic Analysis & Pairing Strategy**  
**Project:** Aaditya Dakhore Portfolio  
**Date:** November 2026

---

## 1. Primary Investigation: The Rechabite (`https://therechabite.com.au/`)

Aaditya identified The Rechabite as his **absolute favorite typography reference**, emphasizing three essential qualities:
1. Expressive, oversized lettering.
2. Unusual letter shapes and distinctive character.
3. Playful typography and daring composition.

We inspected the live rendered DOM, stylesheets, and font binaries (`.woff2`) embedded within The Rechabite's production theme (`wp-content/themes/startdigital/`). Here are the exact findings:

### Exact Typefaces Identified in Source Code

```css
/* Extracted from The Rechabite Production CSS */
@font-face {
  font-family: 'Parabole';
  src: url('/wp-content/themes/startdigital/static/fonts/parabole.woff2') format('woff2');
}
@font-face {
  font-family: 'Founders Grotesk Condensed';
  src: url('/wp-content/themes/startdigital/static/fonts/founders-grotesk-condensed.woff2') format('woff2');
}
@font-face {
  font-family: 'Founders Grotesk Medium';
  src: url('/wp-content/themes/startdigital/static/fonts/founders-grotesk-medium.woff2') format('woff2');
}
@font-face {
  font-family: 'Founders Grotesk';
  src: url('/wp-content/themes/startdigital/static/fonts/founders-grotesk.woff2') format('woff2');
}
@font-face {
  font-family: 'Gosha Sans';
  src: url('/wp-content/themes/startdigital/static/fonts/gosha-sans.woff2') format('woff2');
}

:root {
  --font-heading-special: "Parabole", sans-serif;
  --font-heading: "Founders Grotesk Condensed", sans-serif;
  --font-event-heading: "Founders Grotesk Medium", sans-serif;
  --font-body: "Founders Grotesk", sans-serif;
  --font-technical: "Gosha Sans", sans-serif;
  --font-technical--font-feature-settings: "ss01";
}
```

---

### Detailed Analysis of Each Face in The Rechabite

#### 1. `Parabole` (The "Unusual Letter Shapes" Face)
* **Foundry / Designer:** Lift Type / Type Department.
* **Character & Anatomy:** Highly idiosyncratic, fluid, curvaceous display typeface with exaggerated roundings, sloping bowl joints, and dramatic pinch points. It feels vintage yet futuristic, psychedelic yet disciplined.
* **Licensing:** Commercial retail license. For a student/personal portfolio, retail licenses can be acquired if desired, or substituted with high-caliber open-access alternatives that capture the same sculptural energy.

#### 2. `Founders Grotesk Condensed` (The "Oversized Towering Headlines" Face)
* **Foundry / Designer:** Klim Type Foundry (Kris Sowersby).
* **Character & Anatomy:** A towering, razor-sharp neo-grotesque that preserves maximum legibility even at enormous optical sizes (100px+). Tight aperture, tall x-height, and massive vertical authority.
* **Licensing:** Klim Type Foundry commercial license.

#### 3. `Gosha Sans` (The "Technical Specifications" Face)
* **Foundry / Designer:** Pangram Pangram (Mat Desjardins).
* **Character & Anatomy:** Industrial grotesque with strong Eastern European/Russian constructivist DNA. Notice the activation of stylistic set `ss01`, which introduces quirky diagonal cuts and squared-off curved strokes (e.g. on `a`, `g`, `k`, `R`).
* **Licensing:** Free for personal portfolio/student non-commercial use directly via Pangram Pangram license agreements.

---

## 2. Analysis of Other Typography References

### 1. Wodniack (`https://wodniack.dev/`)
* **Heading 1:** `Bigger Display` (ultra-bold, tight, heavy geometric sans).
* **Editorial Flourish:** `PPEditorialNew` (Pangram Pangram) — high-contrast, graceful 1990s retro-editorial serif.
* **Technical Monospace:** `PPFraktionMono` (Pangram Pangram) — unapologetically mechanical, punch-card monospaced sans with stark rectangular forms.
* **Key Takeaway:** Using a high-contrast serif for narrative moments ("About Me", "Philosophy") alongside a hard-edged mono for code/security specs creates exceptional editorial tension.

### 2. Eliza Doltu (`https://www.elizadoltuofficial.net/`)
* **Display / Accent:** `Kenoky` (luxury high-contrast serif) paired with `Geist` (Vercel's precision engineering grotesque) and `Montserrat` / `Urbanist`.
* **Key Takeaway:** Precision grotesque typography ensures engineering credibility, while a sharp, distinctive display font gives the site an immediate personal signature.

### 3. Jaspreet Singh (`https://jaspreetsingh.xyz/`)
* **Core Body:** `Inter` (weights 300 to 700).
* **Personal Handwriting:** `Swanky and Moo Moo` (Google Fonts) — loose, casual, doodle-like handwriting font.
* **Key Takeaway:** The handwritten annotations break through the clean grid to say: *"A real human wrote this."* It prevents the site from ever looking like an AI-generated template.

---

## 3. Typographic Strategy for Aaditya's Portfolio

To achieve The Rechabite's visual power while ensuring 100% web performance, accessibility, and legal reproducibility, we recommend two parallel paths:

### Path A: Exact Match / Permitted Self-Hosted Pairing
If Aaditya elects to self-host the exact webfont files for his personal portfolio:
* **Display Statements:** `Parabole`
* **Condensed Headlines:** `Founders Grotesk Condensed`
* **Technical / HTB / Spec Badges:** `Gosha Sans` (with `ss01`)
* **Body / System Text:** `Founders Grotesk` or `Geist`

### Path B: High-Caliber Open-Source / Free-License Direct Equivalents
Curated pairings from Google Fonts and Fontshare that match the exact aesthetic DNA without licensing hurdles:

| Role in System | The Rechabite Original | Ideal Open-Source Alternative | Why It Works |
| :--- | :--- | :--- | :--- |
| **Sculptural Display** | `Parabole` | **`Syne`** (800 / Extra Bold) or **`Unbounded`** | `Syne` features stunning, unconventional letter-shapes with dramatic geometric flair and humanist loops. |
| **Oversized Condensed** | `Founders Grotesk Cond.` | **`Anton`** or **`Bebas Neue`** / **`Chivo`** | Massive vertical impact, zero horizontal wasted space, powerful for giant name displays. |
| **Technical / Systems** | `Gosha Sans` (ss01) | **`Space Grotesk`** or **`JetBrains Mono`** | Squared geometry, sharp ink traps, brutalist engineering look without cliché matrix green. |
| **Editorial Body** | `Founders Grotesk` | **`Instrument Sans`** or **`Plus Jakarta Sans`** | High legibility, modern neo-grotesque proportions, crisp rendering on high-DPI and mobile screens. |
| **Human Annotations** | `Swanky and Moo Moo` | **`Caveat`** or **`Nanum Pen Script`** | Whimsical, authentic margin notes and personal asides. |

---

## 4. Typography Scale & Hierarchy Tokens

```css
/* Fluid Typography System for Large Displays to Mobile */
:root {
  /* Display / Hero */
  --text-hero: clamp(3.25rem, 8.5vw, 7.5rem);
  --leading-hero: 0.92;
  --tracking-hero: -0.04em;

  /* Section Headlines */
  --text-h1: clamp(2.25rem, 5vw, 4.25rem);
  --leading-h1: 1.02;
  --tracking-h1: -0.03em;

  /* Subheadings & Project Titles */
  --text-h2: clamp(1.5rem, 2.8vw, 2.25rem);
  --leading-h2: 1.15;
  --tracking-h2: -0.02em;

  /* Technical Specs & Section Tags */
  --text-tech: 0.8125rem; /* 13px */
  --leading-tech: 1.4;
  --tracking-tech: 0.08em; /* Uppercase tracked */

  /* Body Text */
  --text-body: clamp(1rem, 1.2vw, 1.125rem);
  --leading-body: 1.6;
  --tracking-body: -0.01em;

  /* Annotations / Doodle Notes */
  --text-doodle: 1.125rem;
  --leading-doodle: 1.3;
}
```
