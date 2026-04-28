# PEKAT VISION Design System

A framework-agnostic, copy-pasteable design system built for industrial and equipment management applications. Extracted from real-world production UI and refined for reuse across diverse project types.

Created by **David Žitník**.

---

## What It Is

PEKAT VISION Design System provides a complete visual foundation — colors, typography, spacing, and 15 production-ready UI components — that works in any web project without build tools or dependencies.

## What's Included

| Layer | Contents |
|-------|----------|
| **Tokens** | 40+ CSS custom properties for colors, typography, spacing, shadows, and sizing |
| **Utilities** | Optional helper classes for layout, spacing, and colors |
| **Components** | 15 self-contained vanilla components (Button, Input, Dropdown, Modal, Table, Pagination, Card, Status Badge, Note Editor, Color Picker, Password Field, Filter Menu, Toast, Empty State, Tabs) |
| **React** | Thin JSX wrappers for all 15 components |
| **Vue** | Thin `.vue` SFC wrappers for all 15 components |
| **Tailwind** | Ready-to-use `tailwind.config.js` extending the PEKAT theme |
| **Docs** | Getting started guide, brand guidelines, interactive component gallery |
| **Examples** | Refactored Equipment Log + Dashboard demo |

## Key Features

- **Zero build step** — Copy files and start using them
- **Zero dependencies** — No npm, no bundler, no framework lock-in
- **Framework-agnostic** — Works with vanilla HTML, React, Vue, or Tailwind
- **Single source of truth** — All values live in one `tokens.css` file
- **Copy-pasteable** — Each component is self-contained; grab only what you need
- **Production-tested** — Extracted from a real industrial equipment management application

## Quick Start

### Vanilla (no build step)

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="components/vanilla/button/button.css" />

<button class="pkv-button pkv-button--primary">Save</button>
```

### React

```jsx
import { PkvButton } from './components/react/Button.jsx';

<PkvButton variant="primary">Save</PkvButton>
```

### Vue

```vue
<script setup>
import PkvButton from './components/vue/PkvButton.vue';
</script>

<template>
  <PkvButton variant="primary">Save</PkvButton>
</template>
```

### Tailwind CSS

```js
// tailwind.config.js
module.exports = {
  presets: [require('./PEKAT-VISION-design-system/tailwind/tailwind.config.js')],
};
```

```html
<button class="bg-pkv-accent text-white rounded-pkv-lg px-4 py-3 font-semibold">
  Save
</button>
```

## Folder Structure

```
PEKAT-VISION-design-system/
├── tokens/                    # CSS custom properties (design tokens)
│   ├── tokens.css             # All design tokens
│   └── tokens-reference.md    # Token documentation
├── utilities/                 # Utility CSS classes
│   ├── spacing.css
│   ├── typography.css
│   ├── layout.css
│   └── colors.css
├── components/
│   ├── vanilla/               # Self-contained HTML/CSS/JS components
│   ├── react/                 # React adapter components (JSX)
│   └── vue/                   # Vue adapter components (SFC)
├── tailwind/                  # Tailwind CSS configuration
│   └── tailwind.config.js
├── docs/                      # Documentation
│   ├── getting-started.md
│   ├── brand-guidelines.md
│   └── component-gallery.html
└── examples/                  # Example projects
    ├── equipment-log/
    └── dashboard/
```

## Component Gallery

Open `docs/component-gallery.html` in your browser to see every component in action with interactive demos and copy-pasteable code snippets.

## Browser Support

All modern browsers (Chrome, Firefox, Safari, Edge). Uses standard CSS Custom Properties and vanilla JavaScript — no polyfills required.

## License

MIT
