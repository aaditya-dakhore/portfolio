# Anti-AI-Slop Writing & Layout Guide

Synthesized from official engineering style guides, human writing essays, and our codebase audits across `Hero.jsx`, `About.jsx`, `Projects.jsx`, `Lab.jsx`, `Contact.jsx`, and `Footer.jsx`.

---

## Primary Human References

1. **Wikipedia — *Signs of AI writing* (`WP:AISIGNS`)**
   - `https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing`
   - Key tells: symmetrical "rule of three" noun-phrase lists, inflated significance on routine work, formulaic card structures, and wrapping plain-English summaries inside monospace/code blocks.
2. **Google Developer Documentation Style Guide**
   - `https://developers.google.com/style`
   - Key rules: write like a knowledgeable peer; reserve `monospace` strictly for actual code, commands, filenames, and real output—never prose summaries; omit needless modifiers.
3. **Paul Graham — *"Write Like You Talk"* & *"Writing, Briefly"***
   - `https://paulgraham.com/talk.html` · `https://paulgraham.com/writing44.html`
   - Key rule: if you wouldn't say a sentence out loud to a friend over coffee, rewrite it. Cut filler ruthlessly.
4. **Simon Willison & Ben Kuhn (Engineering Blogs)**
   - `https://simonwillison.net` · `https://www.benkuhn.net`
   - Key rule: *"Show, don't tell."* Anchor notes in real examples, actual command outputs, specific gotchas, or edge cases—never syllabus keyword dumps.
5. **High-Craft Engineer Portfolios (Paco Coursey, Rauno Freiberg, Emil Kowalski, Lee Robinson)**
   - Key pattern: border-driven partitioning over nested SaaS cards, strict left-anchored alignment, and zero-friction contact (email + copy over multi-field lead forms).

---

## 1. Copy & Tone Rules (What to Ban)

- **Banned AI adjectives:** *rigorous, cutting-edge, comprehensive, high-throughput, robust, seamless, state-of-the-art, resilient, dynamic, hyper-performant, end-to-end.*
- **Banned boilerplate:** *"Passionate about..."*, *"from the ground up"*, *"built across my journey"*, *"in today's evolving threat landscape"*, *"at the intersection of..."*.
- **No fake code-comment headers:** Never prefix headings with `//` or `/* ... */` (e.g., `// Verified Module Statuses`, `// Academic History`).
- **No fake system/telemetry roleplay:** Never use `SYS //`, `OPERATOR // SYS-01`, `ONLINE`, `DIRECT TRANSMISSION // DISPATCH`, `Payload // Message`, or `STATUS: ACTIVE` on static portfolio blocks.
- **Write at student scale, honestly:** State what you built, broke, or configured (*"Configured 5 VLANs and extended ACLs in Packet Tracer"*) instead of CISO cosplay (*"Enterprise-grade multi-layered security posture"*).

---

## 2. Terminal / CLI Proof Rules (Fixing `Lab.jsx` Module Text)

Why our first `Lab.jsx` module boxes still looked like slop:
1. **Channel confusion (`cmd` vs `out`):** Putting syllabus keyword lists (`CIA triad, risk surface, privilege boundaries`) inside a monospace terminal box right below `$ whoami && id` pretends to be `stdout` when it isn't.
2. **Symmetrical "Rule of Three" cadence:** Every module had an identical 3-noun-phrase list separated by commas/middots.
3. **Command-to-summary mismatch:** Running `chmod 600` (which prints nothing) and claiming `journalctl logs` in the output line.

**How to fix it:**
- **Separate real terminal output from human notes.** If you show a command, show either real trimmed output *or* no fake `stdout` line at all.
- **Write specific, varied 1-line lab notes** in normal body font (`Space Grotesk`)—focusing on one real thing you practiced, tested, or learned (e.g., why SSH rejects keys with `0644` permissions, or tracing why a packet dropped).
- **Vary sentence shape** across modules instead of forcing all 6 cards into the exact same grammatical template.

---

## 3. Text Placement & Visual Hierarchy Rules

1. **Card discipline:** *"If removing the background, radius, and shadow doesn't break grouping, don't make it a card."* Prefer `1px` hairlines (`divide-y`) over wrapping every row in its own rounded box.
2. **Max 1 metadata line per entry:** Collapse `eyebrow pill + title + subtitle + status badge` into `Title` + `1 factual metadata line` (`Issuer · Year` or `Module #`).
3. **Omit prose on self-explanatory credentials:** A certification like `Cisco CCNA: Introduction to Networks (ITN)` needs its spec table (`Models`, `Addressing`, `Switching`, `Routing`, `Lab Env`), not a 2-line marketing paragraph.
4. **Locked / upcoming items:** Don't use `opacity: 0.3` blur hacks or fake redacted paragraphs. Show only `Index + Title + State` in muted ink with a flat dashed border and zero elevation.
5. **No tag/badge spam:** Reserve pills for genuinely mutable states; render static topic lists as a single clean delimited line or structured spec rows.
6. **Consistent geometry:** Keep `0px` constructivist corners across `Projects`, `Lab`, `Skills`, and `Contact`—never mix `rounded-2xl` SaaS boxes into a sharp grid system.
