---
name: landing-section
description: The markup pattern, CSS file placement and responsive checklist for adding or changing a section of the Fieldnote landing page (navbar, hero, features, how it works, testimonials, pricing, FAQ, email CTA, footer). Use when creating, restructuring or reviewing a page section, so every section stays consistent, accessible and mobile-first.
---

# Landing section pattern

## Markup

Every content section follows this skeleton in `index.html`:

```html
<section class="section section--<name>" id="<name>" aria-labelledby="<name>-title">
  <div class="container">
    <header class="section__header">
      <p class="eyebrow">Short label</p>
      <h2 class="section__title" id="<name>-title">Sentence-case heading</h2>
      <p class="section__lead">One or two sentences.</p>
    </header>
    <!-- section body: use a list (ul/ol) when items repeat -->
  </div>
</section>
```

- `id` matches the navbar anchor (`#features`, `#how-it-works`, `#pricing`, `#faq`).
- Repeating items (features, steps, testimonials, plans) are `<ul role="list">` / `<ol>` of `<li>`.
- Testimonials use `<figure>` with `<blockquote>` and `<figcaption>`.
- The FAQ uses native `<details>`/`<summary>`, so it works without JavaScript.
- Forms have a visible `<label>` (or `.visually-hidden` label), `type="email"`, `autocomplete="email"`,
  and a live region (`role="status"` or `aria-live="polite"`) for messages.
- Decorative SVGs get `aria-hidden="true"` and `focusable="false"`.

## CSS placement

| What                              | File                                                            |
| --------------------------------- | --------------------------------------------------------------- |
| New colour, size or spacing value | `src/styles/tokens.css` only                                    |
| Element defaults, utilities       | `src/styles/base.css`                                           |
| `.container`, `.section`, grids   | `src/styles/layout.css`                                         |
| Section-specific rules            | `src/styles/sections.css`, under a `/* == <Name> == */` comment |

Naming: BEM-ish (`.plan`, `.plan__price`, `.plan--featured`). No ids in CSS selectors.

## Responsive checklist

Check each item at **375px, 768px and 1280px**:

- [ ] No horizontal scroll (`scrollWidth <= innerWidth`).
- [ ] Grids collapse to one column below `48em`. Features and pricing use 3 columns from `64em`.
- [ ] Tap targets are at least 44×44px.
- [ ] Text never overflows its card, and long words wrap (`overflow-wrap: anywhere` on email strings).
- [ ] Images and SVGs scale (`max-width: 100%; height: auto`).
- [ ] The navbar collapses to a menu button below `48em`, and the menu closes on link click and Escape.
- [ ] Focus is visible on every interactive element.
- [ ] Motion is disabled under `prefers-reduced-motion: reduce`.
