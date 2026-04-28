# PEKAT VISION Design Tokens Reference

This document lists every token in the PEKAT VISION Design System, its value, and typical usage.

Created by **David Žitník**.

---

## Brand

| Token | Value | Usage |
|-------|-------|-------|
| `--pkv-bg` | `rgb(3, 46, 63)` | Primary application background, top nav |
| `--pkv-accent` | `rgb(10, 153, 209)` | Primary accent color, CTAs, active states, links |
| `--pkv-card` | `rgb(247, 250, 253)` | Card and surface backgrounds on light themes |

---

## Status Palette

Used for status indicators, badges, and labels in the Equipment Log and similar modules.

| Token | Value | Usage |
|-------|-------|-------|
| `--pkv-status-feas` | `#93c47d` | "Feasibility study" status |
| `--pkv-status-devel` | `#8faadc` | "In development" status |
| `--pkv-status-sales` | `#CC99FF` | "Sales" status |
| `--pkv-status-onsite` | `#ffd966` | "On site" status |
| `--pkv-status-loaned` | `#e06666` | "Loaned" status |

---

## Neutral Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--pkv-text-primary` | `rgba(3, 46, 63, 0.95)` | Headings, primary body text |
| `--pkv-text-secondary` | `rgba(3, 46, 63, 0.7)` | Secondary labels, descriptions |
| `--pkv-text-muted` | `rgba(3, 46, 63, 0.5)` | Placeholder text, disabled states, timestamps |
| `--pkv-border` | `rgba(0, 0, 0, 0.12)` | Standard dividers and borders |
| `--pkv-border-light` | `rgba(0, 0, 0, 0.08)` | Subtle separators, card outlines |

---

## Feedback

| Token | Value | Usage |
|-------|-------|-------|
| `--pkv-error` | `#e06666` | Error messages, invalid states, destructive actions |
| `--pkv-error-hover` | `rgb(200, 80, 80)` | Error state hover |
| `--pkv-success` | `#93c47d` | Success messages, confirmations |
| `--pkv-success-hover` | `#7aad64` | Success state hover |

---

## Typography

| Token | Value | Usage |
|-------|-------|-------|
| `--pkv-font-family` | `'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif` | Base font stack |
| `--pkv-font-size-xs` | `11px` | Tiny labels, timestamps |
| `--pkv-font-size-sm` | `12px` | Small labels, tags, helper text |
| `--pkv-font-size-base` | `13px` | Default body text |
| `--pkv-font-size-md` | `14px` | Slightly larger body text, buttons |
| `--pkv-font-size-lg` | `20px` | Section headings, card titles |
| `--pkv-font-weight-normal` | `400` | Regular body text |
| `--pkv-font-weight-medium` | `500` | Emphasized labels, buttons |
| `--pkv-font-weight-semibold` | `600` | Sub-headings, table headers |
| `--pkv-font-weight-bold` | `700` | Page titles, strong emphasis |
| `--pkv-line-height` | `1.35` | Default line height for readability |

---

## Spacing — Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--pkv-radius-sm` | `6px` | Small inputs, badges |
| `--pkv-radius-md` | `8px` | Buttons, standard inputs |
| `--pkv-radius-lg` | `10px` | Cards, panels |
| `--pkv-radius-xl` | `14px` | Large cards, modals |
| `--pkv-radius-2xl` | `18px` | Hero cards, feature sections |
| `--pkv-radius-full` | `999px` | Pills, avatars, circular elements |

---

## Spacing — Space

| Token | Value | Usage |
|-------|-------|-------|
| `--pkv-space-xs` | `4px` | Tight internal padding, icon gaps |
| `--pkv-space-sm` | `8px` | Inline spacing, button padding |
| `--pkv-space-md` | `10px` | Default gap in compact layouts |
| `--pkv-space-lg` | `12px` | Card internal padding |
| `--pkv-space-xl` | `14px` | Form group gaps |
| `--pkv-space-2xl` | `18px` | Section internal padding |
| `--pkv-space-3xl` | `24px` | Card padding, modal internal spacing |
| `--pkv-space-4xl` | `28px` | Large section gaps |
| `--pkv-space-5xl` | `40px` | Page-level margins, hero spacing |

---

## Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `--pkv-shadow-sm` | `0 4px 14px rgba(0,0,0,0.06)` | Subtle elevation, cards at rest |
| `--pkv-shadow-md` | `0 10px 20px rgba(0,0,0,0.15)` | Dropdowns, popovers |
| `--pkv-shadow-lg` | `0 20px 40px rgba(0,0,0,0.28)` | Modals, dialogs |
| `--pkv-shadow-xl` | `0 20px 40px rgba(0,0,0,0.4)` | Maximum elevation, overlays |

---

## Sizing

| Token | Value | Usage |
|-------|-------|-------|
| `--pkv-control-height` | `34px` | Default height for inputs, buttons, selects |
| `--pkv-control-height-lg` | `48px` | Large controls, primary CTAs |
| `--pkv-max-content-width` | `1900px` | Maximum layout width for ultra-wide screens |

---

## Prefix Convention

All tokens use the `--pkv-` prefix to avoid collisions with third-party libraries and to make token usage immediately identifiable in code reviews.

## How to Use

Import `tokens.css` at the root of your application before any component styles:

```html
<link rel="stylesheet" href="tokens/tokens.css" />
```

Or in CSS:

```css
@import url('tokens/tokens.css');
```

Then reference tokens anywhere:

```css
.my-button {
  background: var(--pkv-accent);
  color: var(--pkv-card);
  padding: var(--pkv-space-sm) var(--pkv-space-lg);
  border-radius: var(--pkv-radius-md);
  font-size: var(--pkv-font-size-md);
  box-shadow: var(--pkv-shadow-sm);
}
```
