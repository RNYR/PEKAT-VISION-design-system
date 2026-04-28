# PEKAT VISION Brand Guidelines

These guidelines ensure consistent, professional representation of the PEKAT VISION brand across all applications, documentation, and marketing materials.

Created by **David Žitník**.

---

## Logo Usage

### Maintain Aspect Ratio
Always scale the logo proportionally. Do not stretch, squeeze, or distort the logo in any dimension.

### Clear Space
Maintain a minimum clear space around the logo equal to the height of the "P" in "PEKAT" on all sides. This ensures the logo remains legible and uncluttered.

### Minimum Size
The logo should never appear smaller than 24px in height for digital use or 10mm for print.

### Backgrounds
- **Preferred:** Use the logo on the brand background (`rgb(3, 46, 63)`) with white or accent-colored text.
- **Acceptable:** Use on white or light gray backgrounds with the primary brand color for the logomark.
- **Avoid:** Do not place the logo on busy patterns, photographs, or colors that reduce contrast.

### Don'ts
- Do not rotate, skew, or apply 3D effects to the logo.
- Do not change the logo colors outside of the approved palette.
- Do not add outlines, shadows, or glows.
- Do not crop or partially obscure the logo.

---

## Color Palette

### Primary Brand Colors

| Color | Token | Hex / RGB | Rationale |
|-------|-------|-----------|-----------|
| Deep Navy | `--pkv-bg` | `rgb(3, 46, 63)` | Conveys professionalism, trust, and industrial reliability. Used as the primary application background and top navigation. |
| Cyan | `--pkv-accent` | `rgb(10, 153, 209)` | Represents technology, innovation, and clarity. Used for CTAs, active states, links, and interactive highlights. |
| Soft White | `--pkv-card` | `rgb(247, 250, 253)` | Provides a clean, readable surface for cards and content areas. Reduces eye strain during long sessions. |

### Neutral Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--pkv-text-primary` | `rgba(3, 46, 63, 0.95)` | Headings, primary body text |
| `--pkv-text-secondary` | `rgba(3, 46, 63, 0.7)` | Secondary labels, descriptions |
| `--pkv-text-muted` | `rgba(3, 46, 63, 0.5)` | Placeholder text, disabled states, timestamps |
| `--pkv-border` | `rgba(0, 0, 0, 0.12)` | Standard dividers and borders |
| `--pkv-border-light` | `rgba(0, 0, 0, 0.08)` | Subtle separators, card outlines |

### Feedback Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--pkv-error` | `#e06666` | Error messages, invalid states, destructive actions |
| `--pkv-error-hover` | `rgb(200, 80, 80)` | Error state hover |
| `--pkv-success` | `#93c47d` | Success messages, confirmations |
| `--pkv-success-hover` | `#7aad64` | Success state hover |

---

## Status Color Meanings

Status colors are used for badges, labels, and indicators in the Equipment Log and similar modules. Each color carries a specific semantic meaning to ensure intuitive understanding at a glance.

| Status | Color | Token | Meaning |
|--------|-------|-------|---------|
| Feasibility | Green | `--pkv-status-feas` `#93c47d` | Item is in feasibility study phase — under evaluation and not yet committed. |
| Development | Blue | `--pkv-status-devel` `#8faadc` | Item is actively being developed or engineered. |
| Sales | Purple | `--pkv-status-sales` `#CC99FF` | Item is in the sales pipeline or awaiting customer decision. |
| On Site | Yellow | `--pkv-status-onsite` `#ffd966` | Item is deployed at a customer location or in active field use. |
| Loaned | Red | `--pkv-status-loaned` `#e06666` | Item is temporarily loaned out — requires tracking and return planning. |
| Custom | Gray | *N/A* | A user-defined status that does not map to the standard workflow. |

> **Accessibility Note:** Do not rely on color alone to communicate status. Always pair status badges with text labels.

---

## Typography Hierarchy

PEKAT VISION uses **Montserrat** for all text. The font family is defined as:

```css
font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
```

### Type Scale

| Token | Size | Weight | Usage |
|-------|------|--------|-------|
| `--pkv-font-size-lg` | 20px | 600 (Semibold) | Page titles, card headers, section headings |
| `--pkv-font-size-md` | 14px | 600 (Semibold) | Sub-headings, table headers, button text |
| `--pkv-font-size-base` | 13px | 400–500 (Normal–Medium) | Body text, form inputs, descriptions |
| `--pkv-font-size-sm` | 12px | 500 (Medium) | Small labels, tags, helper text, timestamps |
| `--pkv-font-size-xs` | 11px | 500 (Medium) | Tiny labels, micro-copy, badge text |

### Line Height
The default line height is `1.35` (`--pkv-line-height`), tuned for readability in dense data interfaces.

### Hierarchy Rules
1. **One page title** per view at 20px/700.
2. **Section headings** at 14px/600 with uppercase label styling for filters and groups.
3. **Body text** at 13px/400–500 for all readable content.
4. **Helper text** at 12px/500 for hints, errors, and secondary information.
5. **Never go below 11px** for any user-facing text.

---

## Do's and Don'ts

### Do
- Use the Deep Navy background for primary application chrome.
- Use Cyan sparingly for primary actions and active states.
- Maintain generous whitespace using the 4px–40px spacing scale.
- Use status colors consistently with their defined meanings.
- Ensure text contrast meets WCAG AA standards (4.5:1 for normal text).
- Use Montserrat for all UI text; fallbacks are for system-level rendering only.

### Don't
- Use the status palette for decorative or non-semantic purposes.
- Mix multiple accent colors in a single view.
- Use pure black (`#000000`) or pure white (`#FFFFFF`) for backgrounds — use the brand tokens instead.
- Stretch, recolor, or modify the logo.
- Use decorative fonts for headings or UI labels.
- Rely solely on color to communicate state or meaning.

---

## Brand Voice

- **Clear and direct:** Use plain language. Avoid jargon where possible.
- **Professional but approachable:** Maintain a tone that respects the user's expertise without being overly formal.
- **Action-oriented:** Buttons and labels should describe what happens ("Save Changes", "Deploy Model"), not generic confirmations ("OK", "Submit").
- **Error-sensitive:** Error messages explain what went wrong and how to fix it.

---

For questions about brand usage, contact the PEKAT VISION design team.
