---
name: brand-guidelines
description: Fieldnote brand rules covering the colour palette (hex values and CSS token names), typography (Fraunces and Inter, type scale), the 4px spacing scale, radii and shadows, and the voice and tone rules with a banned-word list. Use when writing or reviewing any Fieldnote copy, choosing colours or fonts, setting spacing, or checking the page against the brand.
---

# Fieldnote brand guidelines

Fieldnote is an async stand-up tool for remote teams. Each person records a short written or voice
update, and Fieldnote turns the updates into one daily digest. The brand should feel like a
well-kept paper notebook: warm, calm, precise.

All values below exist as CSS custom properties in `src/styles/tokens.css`. **Always use the token,
never the raw value.**

## Colour

| Role            | Token                 | Hex       | Use                                                                     |
| --------------- | --------------------- | --------- | ----------------------------------------------------------------------- |
| Ink             | `--color-ink`         | `#14213D` | Headings, body text, dark sections, footer                              |
| Paper           | `--color-paper`       | `#FBF8F3` | Page background                                                         |
| Card            | `--color-card`        | `#FFFFFF` | Cards, inputs                                                           |
| Signal (accent) | `--color-signal`      | `#FF6B3D` | Primary buttons, key highlights. **Never as text on light backgrounds** |
| Signal soft     | `--color-signal-soft` | `#FFE6DC` | Badges, icon backgrounds                                                |
| Moss            | `--color-moss`        | `#2F7D63` | Success states, check marks                                             |
| Slate           | `--color-slate`       | `#4D5566` | Secondary text                                                          |
| Line            | `--color-line`        | `#E7E1D6` | Borders, dividers                                                       |
| Error           | `--color-error`       | `#B42318` | Form errors                                                             |

Contrast rules (WCAG AA):

- Primary buttons use **Ink text on Signal** (about 5.8:1). Never put white text on Signal.
- On Ink backgrounds, use Paper for text and Signal only for large text or icons.
- Slate on Paper is about 7:1 and fine for body text.

## Typography

- **Display:** `Fraunces` (serif, weights 600 and 700), token `--font-display`. Use it for `h1`–`h3`
  and pricing numbers only.
- **Body/UI:** `Inter` (weights 400, 500 and 600), token `--font-body`. Use it for everything else.
- Fallbacks: `Georgia, serif` and `system-ui, sans-serif`.
- Fluid type scale tokens:

| Token            | Size                                     | Use              |
| ---------------- | ---------------------------------------- | ---------------- |
| `--step-5`       | `clamp(2.5rem, 1.8rem + 3.5vw, 4.25rem)` | Hero h1          |
| `--step-4`       | `clamp(2rem, 1.6rem + 2vw, 3rem)`        | Section h2       |
| `--step-3`       | `clamp(1.5rem, 1.3rem + 1vw, 2rem)`      | Prices           |
| `--step-2`       | `1.25rem`                                | Card h3          |
| `--step-1`       | `1.125rem`                               | Lead paragraphs  |
| `--step-0`       | `1rem`                                   | Body             |
| `--step-minus-1` | `0.875rem`                               | Captions, labels |

- Line height: 1.1 for headings and 1.6 for body. Keep measure at or below `65ch`.

## Spacing, shape, depth

- 4px base scale: `--space-1` 4px, `--space-2` 8px, `--space-3` 12px, `--space-4` 16px, `--space-5` 24px,
  `--space-6` 32px, `--space-7` 48px, `--space-8` 64px, `--space-9` 96px.
- Section vertical padding: `--space-8` on mobile, `--space-9` from 64em.
- Container: max width `72rem`, inline padding `--space-5`.
- Radius: `--radius-sm` 8px (inputs, buttons), `--radius-md` 16px (cards), `--radius-pill` 999px (badges).
- Shadow: one soft shadow only, `--shadow-card`. No glows and no gradients except the hero backdrop.

## Voice and tone

Write like a thoughtful teammate leaving a clear note.

- **Plain and concrete.** "Your stand-up, written once, read by everyone" beats "Revolutionise team sync".
- **Calm, not hype.** No exclamation marks in headings. At most one exclamation mark on the whole page.
- **Second person, active voice.** "You record a two-minute update" rather than "Updates are recorded".
- **Short.** Hero headline ≤ 8 words. Feature blurb ≤ 25 words. FAQ answer ≤ 45 words.
- **Sentence case** for all headings and buttons ("Start free trial", not "Start Free Trial").
- **Banned words:** revolutionary, game-changer, synergy, seamless, cutting-edge, leverage, unlock,
  supercharge, 10x, best-in-class, world-class.
- Buttons start with a verb: "Start free", "See how it works", "Join the list".
