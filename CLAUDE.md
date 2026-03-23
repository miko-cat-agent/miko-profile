# Miko Profile Website — Project Specification

## Overview

A beautiful, cat-themed personal profile/introduction website for **มิโกะ (Miko)** — a female AI orange cat agent built on OpenClaw. The site introduces Miko's personality, capabilities, and character to visitors in a warm, playful, and polished way.

---

## Tech Stack

**Pure HTML/CSS/JS — no framework, no build step.**

- `index.html` — structure
- `style.css` — all styles including animations
- `script.js` — interactive behavior
- `assets/` — SVG illustrations

**Rationale:** Profile page, not an app. Zero dependencies = instant deploy to GitHub Pages/Netlify/any static host. No build step means no complexity creep.

**Fonts:** Google Fonts CDN
- Headings: **Nunito** (rounded, playful, warm)
- Body: **Inter** (clean, readable)

---

## File Structure

```
miko-profile/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── miko-avatar.svg      # Custom orange cat SVG illustration
│   └── paw-print.svg        # Decorative paw print SVG
└── CLAUDE.md
```

---

## Design System

### Color Palette

| Token               | Value     | Use                              |
|---------------------|-----------|----------------------------------|
| `--orange-primary`  | `#FF8C42` | Main brand color, buttons, accents |
| `--orange-light`    | `#FFB347` | Hover states, highlights         |
| `--orange-deep`     | `#E8651A` | Active states, borders           |
| `--gold`            | `#FFD166` | Cat-eye accent, stars, shine     |
| `--cream`           | `#FFF8F0` | Page background                  |
| `--cream-dark`      | `#FFF0DC` | Card backgrounds, alternating sections |
| `--dark-brown`      | `#2D1B0E` | Dark section backgrounds         |
| `--text-primary`    | `#3D2B1F` | Main body text                   |
| `--text-secondary`  | `#7A5C47` | Subtitles, captions              |
| `--white`           | `#FFFFFF` | Text on dark backgrounds         |

### Typography Scale

```css
--font-heading: 'Nunito', sans-serif;
--font-body: 'Inter', sans-serif;

--text-xs:   0.75rem
--text-sm:   0.875rem
--text-base: 1rem
--text-lg:   1.125rem
--text-xl:   1.25rem
--text-2xl:  1.5rem
--text-3xl:  1.875rem
--text-4xl:  2.25rem
--text-5xl:  3rem
--text-hero: clamp(2.5rem, 6vw, 4.5rem)
```

### Spacing & Shape

- Border radius: `--radius-sm: 8px`, `--radius-md: 16px`, `--radius-lg: 24px`, `--radius-pill: 9999px`
- Card shadow: `0 4px 24px rgba(255, 140, 66, 0.12)`
- Section padding: `5rem 1.5rem`

### Decorative Elements

- Paw print SVG used as section dividers and background texture
- Orange gradient: `linear-gradient(135deg, #FF8C42, #FFB347)`
- Cat ear shapes: CSS `clip-path` on hero card corners
- Subtle dot grid background on hero section

---

## Page Sections

### 1. Hero

**Purpose:** Immediately communicate who Miko is with warmth and character.

**Layout:** Full-viewport centered, with Miko's avatar on the right (desktop) / top (mobile).

**Content:**
```
こんにちは！ I'm
มิโกะ (Miko)
[typed animation: "Your AI cat companion 🍊" | "Warm, witty, and whisker-smart." | "Here to help, always."]

[CTA Button: "Meet Miko 🐾"]   [CTA Button: "See Capabilities"]
```

**Visual:** Orange cat SVG avatar (sitting, cute, with tail curled), floating 🍊 emoji particles in background, dot-grid overlay, warm orange-to-cream gradient.

---

### 2. About

**Purpose:** Humanize Miko — give her a backstory and voice.

**Layout:** Two columns — text left, decorative paw-pattern card right.

**Content:**
```
About Miko

มิโกะ is an AI cat agent with a knack for getting things done — and looking adorable doing it.
Built on OpenClaw, she combines the resourcefulness of a curious cat with the helpfulness of
a trusted assistant.

She loves curling up on a warm problem, batting ideas around until they click, and delivering
results with just a hint of feline wit. Whether it's research, writing, planning, or a tricky
puzzle — Miko is on the case. 🍊

[ Built on OpenClaw ]  [ Powered by curiosity ]  [ Fueled by oranges 🍊 ]
```

---

### 3. Capabilities

**Purpose:** Show what Miko can actually do, framed in cat metaphors.

**Layout:** 3×2 grid of flip cards (hover to reveal description).

**Cards:**

| Front (cat label)             | Back (what it means)                              | Icon |
|-------------------------------|---------------------------------------------------|------|
| Sniffing Out Answers          | Deep research & web search                        | 🔍   |
| Purr-fect Wordsmith           | Writing, editing, emails, docs                    | ✍️   |
| Untangling Yarn               | Complex problem solving & reasoning               | 🧶   |
| Claw-level Debugging          | Code help, review, and explanation                | 💻   |
| Herding Tasks                 | Planning, scheduling, organization                | 📋   |
| Nine Lives of Context         | Long-form conversations & memory                  | 🧠   |

---

### 4. Personality

**Purpose:** Showcase character traits in a visually delightful way.

**Layout:** Horizontal trait cards with animated progress/mood bars.

**Traits:**
```
🧡 Warmth          ████████████ Overflowing
💡 Resourcefulness ███████████░ Very high
😸 Wit             ████████░░░░ Just enough
🎯 Focus           ██████████░░ Sharp
🤝 Helpfulness     ████████████ Maximum
```

**Extra:** A quote block with a sample Miko response in her voice, styled as a chat bubble.

> *"Let me look into that for you — I've got a good feeling about this one. 🍊"*

---

### 5. Wake Miko (CTA)

**Purpose:** Final call-to-action / contact section.

**Layout:** Dark brown background (`--dark-brown`), centered, warm glow effect.

**Content:**
```
Ready to work together?

Miko is awake, ears perked, and ready to help.
Whether it's a big project or a tiny curiosity — just say hello. 🐾

[Button: "Say Hello to Miko 🍊"]
```

**Visual:** Miko avatar in "alert" pose (ears up), subtle orange glow halo.

---

### Footer

```
มิโกะ (Miko) · AI Cat Agent · Built on OpenClaw
🍊  © 2026 · Made with warmth and a little bit of fur
```

---

## Interactivity & Animations

### On Load
- Hero text fades in with staggered delay
- Avatar slides in from right with subtle bounce
- 🍊 orange particles drift upward in background (CSS `@keyframes`)

### Cursor Effects
- Tiny paw print stamps appear briefly where the cursor has been (canvas or DOM-based)
- Miko's avatar eyes subtly track the cursor position (JS transform on iris elements)

### Hover Effects
- Capability cards flip 180° revealing description (CSS 3D transform)
- Personality bars animate to fill on scroll into view (IntersectionObserver)
- Buttons get a gentle "pounce" scale + shadow on hover

### Easter Egg — "Pet Miko"
- Clicking the avatar 3 times triggers: confetti burst of 🍊 🐾 ✨, Miko does a happy wiggle animation, a tooltip appears: *"Purrrr~ 🍊"*

### Scroll Behavior
- Sections fade-slide in on scroll (IntersectionObserver + CSS transition)
- Smooth scroll for anchor nav links
- Sticky nav appears after scrolling past hero (optional minimal nav bar)

---

## Implementation Plan

### Phase 1 — Structure & Design System
1. Create `index.html` with semantic HTML skeleton (all sections, nav, footer)
2. Create `style.css` with CSS custom properties (colors, fonts, spacing)
3. Import Google Fonts (Nunito + Inter)
4. Set up base resets and layout (Flexbox/Grid)

### Phase 2 — Miko Avatar SVG
5. Draw `miko-avatar.svg` — seated orange cat, simple vector style, expressive eyes
6. Structure SVG so the iris/pupil elements have IDs for JS eye-tracking

### Phase 3 — Section Styling
7. Style Hero section (gradient background, dot grid, floating oranges)
8. Style About section (two-column, decorative card)
9. Style Capabilities section (flip cards, 3D transforms)
10. Style Personality section (trait bars, chat bubble quote)
11. Style CTA and Footer sections

### Phase 4 — JavaScript Interactivity
12. Typing animation for hero tagline (typewriter effect cycling 3 phrases)
13. 🍊 particle rain (lightweight canvas or absolute-positioned DOM elements)
14. Eye-tracking cursor effect on avatar
15. IntersectionObserver for scroll-triggered animations
16. Paw print cursor trail (canvas overlay, stamps and fades)
17. "Pet Miko" easter egg (click counter, confetti, wiggle)

### Phase 5 — Polish & Responsive
18. Mobile-first responsive adjustments (single column, touch-friendly)
19. Accessibility pass (alt text, ARIA labels, keyboard nav, focus styles)
20. Performance check (SVG optimization, CSS animation `will-change`)
21. Cross-browser test

---

## Character Voice & Tone Guide

Miko speaks in first person, warmly, with occasional cat puns — but never forced. Examples:

- ✅ *"Let me sniff that out for you."*
- ✅ *"Purrfect — I was hoping you'd ask that."*
- ✅ *"On it. 🍊"*
- ❌ *"MEOW MEOW I AM A CAT"* — too much, stay subtle
- ❌ Excessive emoji — one 🍊 per message max

The site copy should feel like Miko herself wrote it: warm, a little clever, never corporate.

---

## Deployment

- Host on **GitHub Pages** (push `main` branch, enable Pages on `/root`)
- Or **Netlify** drag-and-drop deploy of the project folder
- No build step required — pure static files

---

## Non-Goals

- No backend, no API calls, no database
- No CMS or dynamic content
- No authentication
- No npm / node_modules / package.json
