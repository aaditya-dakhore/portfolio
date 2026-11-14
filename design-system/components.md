# Component Specifications (Dual Theme)

**Direction:** Concept 02 Constructivist (Primary Light) + Warm Dark Charcoal (Secondary Dark)  
**Core Invariant:** All components dynamically inherit theme tokens via CSS variables.

---

## 1. Floating Glass Navigation with Integrated Theme Toggle

### Visual Specification

A floating pill/capsule bar fixed to the top center of the viewport, inspired by Squared Media's layered frosted glass technique. The theme toggle is integrated **inside the navigation bar at its far right**, separated from navigation links by a subtle divider.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│  [AD]  ·  [01] About   [02] Projects   [03] Lab   [04] Skills   [05] Contact  │ ☼/☾ │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### CSS Implementation

```css
.nav-floating-bar {
  position: fixed;
  top: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: var(--z-nav);
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px 8px 20px;
  border-radius: var(--radius-pill);
  background: var(--glass-bg);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
  transition: background var(--dur-base) var(--ease-out),
              border-color var(--dur-base) var(--ease-out),
              box-shadow var(--dur-base) var(--ease-out);
}

.nav-links-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
}

.nav-link {
  font-family: var(--font-body);
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-secondary);
  text-decoration: none;
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  transition: color var(--dur-fast) var(--ease-out),
              background var(--dur-fast) var(--ease-out);
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.nav-coord {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--cobalt);
  letter-spacing: 0.08em;
  opacity: 0.85;
}

.nav-link:hover {
  color: var(--text);
  background: var(--surface-raised);
}

.nav-link.active {
  color: var(--text);
  background: var(--cobalt-dim);
}

.nav-link.active .nav-coord {
  opacity: 1;
}

/* Nav divider before theme toggle */
.nav-divider {
  width: 1px;
  height: 20px;
  background: var(--border);
  margin: 0 4px;
}

/* Theme Toggle Button (Inside far right of nav) */
.theme-toggle-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-secondary);
  cursor: pointer;
  padding: 0;
  transition: all var(--dur-fast) var(--ease-out);
  flex-shrink: 0;
}

.theme-toggle-btn:hover {
  color: var(--cobalt);
  border-color: var(--cobalt-border);
  background: var(--surface-raised);
  transform: rotate(15deg);
}

.theme-toggle-btn:focus-visible {
  outline: 2px solid var(--cobalt);
  outline-offset: 2px;
}

.theme-toggle-btn svg {
  width: 17px;
  height: 17px;
  fill: currentColor;
}
```

---

## 2. Buttons

### Primary CTA Button — International Orange
Used for primary actions (e.g. "Get in touch", "Download CV"):

```css
.btn-primary {
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 600;
  color: #ffffff;
  background: var(--orange);
  border: none;
  border-radius: var(--radius-sm);
  padding: 12px 28px;
  cursor: pointer;
  letter-spacing: 0.02em;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: background var(--dur-fast) var(--ease-out),
              transform var(--dur-fast) var(--ease-out),
              box-shadow var(--dur-fast) var(--ease-out);
}

.btn-primary:hover {
  background: #ff6b4a;
  transform: translateY(-1px);
  box-shadow: 0 4px 16px var(--orange-dim);
}

.btn-primary:active {
  transform: translateY(0);
}
```

### Secondary Button — Cobalt Outline
Used for secondary actions (e.g. "Explore Projects", "View GitHub"):

```css
.btn-secondary {
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--cobalt);
  background: transparent;
  border: 1px solid var(--cobalt-border);
  border-radius: var(--radius-sm);
  padding: 11px 26px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all var(--dur-fast) var(--ease-out);
}

.btn-secondary:hover {
  background: var(--cobalt-dim);
  border-color: var(--cobalt);
  color: var(--cobalt-bright);
}
```

---

## 3. Project Cards (Standard & Horizontal Sticky Scroll)

Project cards showcase real projects (`tux-pet-js`, `TrueCheck-backend`, `habitquest`, `oddsHawk`) with constructivist technical headers.

```css
.project-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 28px 32px;
  position: relative;
  overflow: hidden;
  transition: border-color var(--dur-base) var(--ease-out),
              transform var(--dur-base) var(--ease-out),
              box-shadow var(--dur-base) var(--ease-out);
}

/* Constructivist top accent line */
.project-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--cobalt);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--dur-base) var(--ease-out);
}

.project-card:hover {
  border-color: var(--cobalt-border);
  transform: translateY(-3px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
}

.project-card:hover::before {
  transform: scaleX(1);
}

/* Horizontal Sticky Scroll Variant */
.project-card-scroll {
  width: 380px;
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .project-card-scroll {
    width: 100%;
  }
}
```

---

## 4. HTB Lab & Certifications Spec Block

Styled as a technical verification datasheet rather than arbitrary gamified badges:

```css
.htb-panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 28px;
}

.htb-path-tag {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--cobalt);
  letter-spacing: 0.1em;
  margin-bottom: 8px;
  text-transform: uppercase;
}

.htb-title {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 16px;
}

.progress-track {
  height: 4px;
  background: var(--surface-raised);
  border-radius: 2px;
  overflow: hidden;
  margin-bottom: 24px;
}

.progress-fill {
  height: 100%;
  background: var(--cobalt);
  border-radius: 2px;
  width: 45%;
}

.htb-module-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid var(--border-subtle);
  font-size: 0.85rem;
}

.htb-module-row:last-child {
  border-bottom: none;
}

.htb-module-name {
  color: var(--text-secondary);
}

.htb-module-status {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--cobalt);
  font-weight: 500;
}
```

---

## 5. Bash Terminal Window (Loading Screen)

The terminal window dynamically adopts `--terminal-bg`, `--terminal-border`, and `--terminal-text` so it looks native in both Light and Dark themes:

```css
.terminal-window {
  width: min(540px, 92vw);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--terminal-bg);
  border: 1px solid var(--terminal-border);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.25);
  font-family: var(--font-mono);
}

.terminal-titlebar {
  background: var(--terminal-bar);
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid var(--terminal-border);
}

.terminal-title-text {
  font-size: 0.72rem;
  color: var(--text-muted);
  margin: 0 auto;
}

.terminal-body {
  padding: 20px 24px;
  font-size: 0.85rem;
  line-height: 1.9;
  color: var(--terminal-text);
}

.terminal-prompt { color: var(--cobalt); font-weight: 600; }
.terminal-output { color: var(--text-secondary); }
.terminal-cursor {
  display: inline-block;
  width: 8px;
  height: 1.1em;
  background: var(--orange);
  vertical-align: text-bottom;
  animation: blink 1s step-end infinite;
}
```

---

## 6. Pac-Man Vertical Scroll Rail

Positioned fixed to the right viewport rail (`right: 24px`), colored with `--rail-track` and `--pacman-fill`:

```css
.scroll-rail {
  position: fixed;
  right: 28px;
  top: 50%;
  transform: translateY(-50%);
  height: 48vh;
  width: 2px;
  z-index: var(--z-rail);
  pointer-events: none;
}

.rail-track {
  position: absolute;
  inset: 0;
  background: var(--rail-track);
}

.rail-fill {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  background: var(--rail-fill);
}

.rail-pacman {
  position: absolute;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 18px;
  height: 18px;
}

.pacman-body-svg {
  fill: var(--pacman-fill);
}
```
