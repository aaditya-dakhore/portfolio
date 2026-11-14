# Design Tokens — Dual Theme System (Concept 02 Light + Warm Charcoal Dark)

**Direction:** Primary Concept 02 Constructivist (Light) with Secondary Warm Dark Charcoal  
**Switching Logic:** Light mode by default; remember selection via `localStorage.getItem('portfolio-theme')`.

---

## 1. Theme-Specific CSS Custom Properties

The system implements a root-level `data-theme` attribute selector on `<html>` or `<body>`.

```css
/* ============================================================
   LIGHT THEME (PRIMARY / DEFAULT — CONCEPT 02)
   ============================================================ */
:root,
[data-theme="light"] {
  /* Canvas & Surfaces */
  --canvas:           #faf9f6;
  --surface:          #ffffff;
  --surface-raised:   #f3f1ec;
  --border:           #e5e2db;
  --border-subtle:    #edeae3;
  --border-active:    rgba(29, 78, 216, 0.35);

  /* Typography */
  --text:             #0a0a0a;
  --text-secondary:   #6b6560;
  --text-muted:       #9e9891;
  --text-inverse:     #faf9f6;

  /* Primary Accent — Cobalt (Original Concept 02) */
  --cobalt:           #1d4ed8;
  --cobalt-bright:    #2563eb;
  --cobalt-dim:       rgba(29, 78, 216, 0.08);
  --cobalt-border:    rgba(29, 78, 216, 0.30);

  /* Secondary Accent — International Orange (Original Concept 02) */
  --orange:           #f95738;
  --orange-dim:       rgba(249, 87, 56, 0.10);
  --orange-border:    rgba(249, 87, 56, 0.35);

  /* Grid & Overlays */
  --grid-line:        #e5e2db;
  --grid-glow:        rgba(29, 78, 216, 0.35);
  --overlay-bg:       rgba(250, 249, 246, 0.88);

  /* Floating Glass Navigation */
  --glass-bg:         rgba(250, 249, 246, 0.82);
  --glass-border:     rgba(10, 10, 10, 0.08);
  --glass-shadow:     0 12px 36px rgba(10, 10, 10, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9);

  /* Terminal Window */
  --terminal-bg:      #f0ece3;
  --terminal-bar:     #e3dec9;
  --terminal-border:  #d5ceb8;
  --terminal-text:    #0a0a0a;

  /* Scroll Progress Rail */
  --rail-track:       #e5e2db;
  --rail-fill:        #1d4ed8;
  --pacman-fill:      #1d4ed8;
}

/* ============================================================
   DARK THEME (SECONDARY — WARM CHARCOAL / GRAPHITE)
   ============================================================ */
[data-theme="dark"] {
  /* Canvas & Surfaces */
  --canvas:           #161615;
  --surface:          #21211f;
  --surface-raised:   #2a2a28;
  --border:           #363532;
  --border-subtle:    #2b2a28;
  --border-active:    rgba(79, 143, 247, 0.45);

  /* Typography */
  --text:             #f4f3ef;
  --text-secondary:   #a4a29a;
  --text-muted:       #686660;
  --text-inverse:     #161615;

  /* Primary Accent — Accessible Cobalt Variant */
  --cobalt:           #4f8ff7;
  --cobalt-bright:    #70a6fa;
  --cobalt-dim:       rgba(79, 143, 247, 0.15);
  --cobalt-border:    rgba(79, 143, 247, 0.40);

  /* Secondary Accent — International Orange */
  --orange:           #f95738;
  --orange-dim:       rgba(249, 87, 56, 0.15);
  --orange-border:    rgba(249, 87, 56, 0.40);

  /* Grid & Overlays */
  --grid-line:        rgba(244, 243, 239, 0.06);
  --grid-glow:        rgba(79, 143, 247, 0.50);
  --overlay-bg:       rgba(22, 22, 21, 0.88);

  /* Floating Glass Navigation */
  --glass-bg:         rgba(33, 33, 31, 0.82);
  --glass-border:     rgba(244, 243, 239, 0.10);
  --glass-shadow:     0 16px 40px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08);

  /* Terminal Window */
  --terminal-bg:      #1a1a18;
  --terminal-bar:     #242422;
  --terminal-border:  #363532;
  --terminal-text:    #f4f3ef;

  /* Scroll Progress Rail */
  --rail-track:       #363532;
  --rail-fill:        #4f8ff7;
  --pacman-fill:      #4f8ff7;
}
```

---

## 2. Shared Invariant Tokens (Both Themes)

### Typography Tokens
```css
:root {
  --font-display: 'Unbounded', sans-serif;
  --font-body:    'Space Grotesk', sans-serif;
  --font-mono:    'JetBrains Mono', monospace;

  /* Type Scale */
  --text-xs:    0.75rem;    /* 12px */
  --text-sm:    0.875rem;   /* 14px */
  --text-base:  1.0rem;     /* 16px */
  --text-lg:    1.125rem;   /* 18px */
  --text-xl:    1.25rem;    /* 20px */
  --text-2xl:   1.5rem;     /* 24px */
  --text-3xl:   2.0rem;     /* 32px */
  --text-4xl:   clamp(2.5rem, 5vw, 3.5rem);
  --text-hero:  clamp(3.5rem, 8vw, 6.5rem);

  /* Line Heights */
  --leading-tight:   1.05;
  --leading-snug:    1.25;
  --leading-normal:  1.6;
  --leading-relaxed: 1.75;

  /* Tracking */
  --tracking-tight:   -0.03em;
  --tracking-normal:   0;
  --tracking-wide:     0.08em;
  --tracking-widest:   0.15em;
}
```

### Spacing & Grid System (4px Scale)
```css
:root {
  --space-1:   4px;
  --space-2:   8px;
  --space-3:   12px;
  --space-4:   16px;
  --space-6:   24px;
  --space-8:   32px;
  --space-12:  48px;
  --space-16:  64px;
  --space-24:  96px;
  --space-32:  128px;

  --radius-xs:   2px;
  --radius-sm:   4px;
  --radius-md:   8px;
  --radius-lg:   12px;
  --radius-pill: 999px;
}
```

### Transitions & Z-Indices
```css
:root {
  --ease-out:    cubic-bezier(0.16, 1, 0.3, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --dur-fast:    150ms;
  --dur-base:    250ms;
  --dur-slow:    500ms;

  --z-base:      1;
  --z-card:      10;
  --z-rail:      80;
  --z-nav:       100;
  --z-terminal:  200;
}
```

---

## 3. Theme Persistence & Anti-Flash Implementation

To prevent a theme flash on page load, a lightweight script must execute synchronously before DOM rendering:

```html
<script>
  (function() {
    try {
      const savedTheme = localStorage.getItem('portfolio-theme');
      // If user saved a preference, use it; otherwise default to LIGHT
      if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
      }
    } catch (e) {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  })();
</script>
```

### Theme Switcher Handler:
```javascript
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', newTheme);
  try {
    localStorage.setItem('portfolio-theme', newTheme);
  } catch(e) {}
  
  // Dispatch custom event if external components (e.g. WebGL Canvas) need notification
  window.dispatchEvent(new CustomEvent('themechanged', { detail: { theme: newTheme } }));
}
```
