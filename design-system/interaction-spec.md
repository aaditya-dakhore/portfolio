# Interaction Specifications (Dual Theme)

**Direction:** Concept 02 Constructivist (Primary Light) + Warm Dark Charcoal (Secondary Dark)

---

## 1. Theme-Switching Interaction

### Core Behavior & Persistence
1. **Default:** Light mode (`data-theme="light"`).
2. **Persistence:** The visitor's preference is saved in `localStorage.getItem('portfolio-theme')`.
3. **First-visit Logic:** If no key exists in `localStorage`, default to `light` mode (do NOT automatically follow OS dark mode).
4. **Subsequent Visits:** Read `portfolio-theme` synchronously before DOM paint to prevent flash of unstyled theme (FOUT).

### Anti-Flash Inline Head Script
```html
<script>
  (function() {
    try {
      var t = localStorage.getItem('portfolio-theme');
      if (t === 'dark') {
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

### Toggle Button Placement & Interaction
- Located **inside the floating glass navigation bar at its far right**.
- Icon: Sun icon (`☀`) displayed in dark mode; Moon icon (`☾`) displayed in light mode.
- Accessible ARIA label: `aria-label="Switch to dark theme"` / `aria-label="Switch to light theme"`.
- Keyboard support: standard button, accessible via `Tab` + `Enter`/`Space`.
- Focus ring: 2px `--cobalt` outline offset by 2px.

### Animation & Smooth Transition
To ensure smooth color transitions without animating every DOM element unnecessarily, apply transitions to background colors, text colors, and border colors:

```css
body,
.project-card,
.nav-floating-bar,
.htb-panel,
.terminal-window,
.btn-primary,
.btn-secondary {
  transition: background-color var(--dur-base) var(--ease-out),
              border-color var(--dur-base) var(--ease-out),
              color var(--dur-base) var(--ease-out),
              box-shadow var(--dur-base) var(--ease-out);
}
```

---

## 2. Bash Terminal Loading Experience

### Specification
A compact, authentic bash terminal window centered on the screen prior to entering the portfolio homepage. Inspired by the entry terminal on `namanoncode.me`.

- **Duration:** ~2.4 seconds total sequence.
- **Dismissible:** Pressing `Escape` or clicking anywhere dismisses the terminal immediately and enters the page.
- **Return Visits:** `sessionStorage.getItem('portfolio_intro_seen')` checks if the terminal was viewed in the current session. If present, the terminal is skipped entirely.

### Sequence Script
```text
$ whoami
> aaditya-dakhore

$ cat about.txt
> B.Tech CSE student.
> Building projects, learning security, figuring things out as I go.

$ ls ./projects
> tux-pet-js  TrueCheck-backend  habitquest  oddsHawk

$ ./launch-portfolio.sh
> [READY] ████████████████████ 100%
```

### Theme Adaptation
- In **Light Mode**: `--terminal-bg: #f0ece3`, `--terminal-bar: #e3dec9`, `--terminal-border: #d5ceb8`, `--terminal-text: #0a0a0a`.
- In **Dark Mode**: `--terminal-bg: #1a1a18`, `--terminal-bar: #242422`, `--terminal-border: #363532`, `--terminal-text: #f4f3ef`.
- Terminal prompt character `$`: always colored `--cobalt`.
- Terminal cursor: always colored `--orange` (blinking 1s step-end).

---

## 3. Horizontal Sticky Project Scrolling (Concept 02)

### Specification
The Projects section pins (`position: sticky; top: 0`) within an outer container whose height equals `calc(100vh * (number_of_cards))`. As the user scrolls vertically down, the internal cards track translates horizontally from right to left.

### Interaction Details
- **Progress Counter:** Displays the active card index (`01 / 04`, `02 / 04`, etc.) in JetBrains Mono.
- **Indicator Bar:** A discrete progress bar fills underneath the counter.
- **Card Focus:** The centered card receives an active top border and subtle elevation.

### JavaScript Implementation
```javascript
function initHorizontalProjectsScroll() {
  const outer = document.querySelector('.projects-scroll-outer');
  const track = document.querySelector('.projects-scroll-track');
  const cards = document.querySelectorAll('.project-card-scroll');
  const counterEl = document.querySelector('.projects-progress-counter');
  if (!outer || !track || cards.length === 0) return;

  function update() {
    if (window.innerWidth < 768) {
      track.style.transform = 'none';
      return;
    }
    const rect = outer.getBoundingClientRect();
    const maxScroll = outer.offsetHeight - window.innerHeight;
    const progress = Math.max(0, Math.min(1, -rect.top / maxScroll));
    const totalTravel = track.scrollWidth - window.innerWidth + 120;
    track.style.transform = `translateX(${-progress * totalTravel}px)`;

    const activeIndex = Math.min(cards.length - 1, Math.floor(progress * cards.length));
    if (counterEl) {
      counterEl.textContent = `0${activeIndex + 1} / 0${cards.length}`;
    }
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}
```

### Mobile & Reduced Motion Fallbacks
- On screens `< 768px`: The outer container collapses to `height: auto`, and the cards arrange in a natural vertical column.
- On `prefers-reduced-motion: reduce`: The sticky scroll is disabled and displays as a standard vertical grid.

---

## 4. Pac-Man Vertical Scroll Progress Rail (Concept 03)

### Specification
A fixed, right-hand progress rail tracking whole-page vertical scroll position. A geometric vector Pac-Man character moves along the rail, continuously chomping while scrolling occurs.

- **Position:** Fixed right rail (`right: 28px`), centered vertically (`top: 50%; transform: translateY(-50%)`).
- **Section Markers:** Discrete dots indicate major sections (`About`, `Projects`, `Lab`, `Skills`, `Contact`).
- **Active Section Indication:** The dot corresponding to the active viewport section expands into a cobalt pill and displays the section label in JetBrains Mono.

### Pac-Man SVG Vector & Animation
```html
<svg viewBox="0 0 20 20" class="pacman-svg">
  <path class="pacman-body-svg" d="M10,10 L20,3 A10,10 0 1 0 20,17 Z">
    <animate attributeName="d"
      values="M10,10 L20,1 A10,10 0 1 0 20,19 Z; M10,10 L20,6 A10,10 0 1 0 20,14 Z; M10,10 L20,1 A10,10 0 1 0 20,19 Z"
      dur="0.45s" repeatCount="indefinite" />
  </path>
</svg>
```

### Theme Adaptation
- In **Light Mode**: Rail track is `#e5e2db`, fill is `#1d4ed8`, Pac-Man is `#1d4ed8`.
- In **Dark Mode**: Rail track is `#363532`, fill is `#4f8ff7`, Pac-Man is `#4f8ff7`.

---

## 5. React Bits CursorGrid Adaptation

### Specification
The WebGL-powered `CursorGrid` component from React Bits wraps the Hero section background.

### Dual-Theme Shader Uniform Configuration:
| Setting | Light Mode (Concept 02) | Dark Mode (Warm Charcoal) |
|---|---|---|
| `cellSize` | 44px | 44px |
| `gridColor` | `#e5e2db` (blueprint line) | `rgba(244, 243, 239, 0.08)` (subtle mineral line) |
| `color` | `#1d4ed8` (electric cobalt) | `#4f8ff7` (accessible cobalt glow) |
| `gridOpacity` | 0.85 (crisp blueprint) | 0.15 (understated ambient) |
| `maxOpacity` | 0.50 (soft illumination) | 0.65 (rich glow) |
| `radius` | 140px | 160px |
| `ambient` | 0.0 | 0.012 (subtle graphite starfield twinkle) |
| `highlight` | `'cell'` | `'area'` |

When the theme toggles, the WebGL canvas updates its uniform colors via the custom event `window.addEventListener('themechanged', e => ...)`.

---

## 6. Accessibility & Reduced Motion Matrix

| Feature | Standard Behavior | Reduced Motion Behavior (`prefers-reduced-motion`) |
|---|---|---|
| Theme Switcher | Instant color transition with 200ms ease | Instant switch with 0ms transition |
| Bash Terminal | 2.4s typewriter animation | Static text displayed immediately; dismiss button present |
| Horizontal Scroll | Sticky pinned vertical-to-horizontal translation | Standard vertical stacking; no horizontal translation |
| Pac-Man Rail | Animated chomp, dynamic scroll tracking | Mouth static at 45° angle; smooth progress rail maintained |
| CursorGrid | Reactive interactive illumination | Static blueprint grid lines; ambient animations paused |
| Heading Entrance | `translateY(24px)` + fade-in | Direct opacity 1, no translateY |
