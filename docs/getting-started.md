# Getting Started

Welcome to the **PEKAT VISION Design System** — a framework-agnostic, copy-pasteable design system for industrial and equipment management applications.

Created by **David Žitník**.

---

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
└── examples/                  # Example projects
```

---

## Installation

Choose the pattern that fits your project setup.

### Vanilla (No Build Step)

Copy the `tokens/`, `utilities/`, and relevant `components/vanilla/` folders into your project. Link the CSS files in your HTML `<head>`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My App</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">
  
  <!-- Tokens first -->
  <link rel="stylesheet" href="tokens/tokens.css" />
  
  <!-- Utilities (optional) -->
  <link rel="stylesheet" href="utilities/utilities.css" />
  
  <!-- Components you need -->
  <link rel="stylesheet" href="components/vanilla/button/button.css" />
  <link rel="stylesheet" href="components/vanilla/input/input.css" />
  <link rel="stylesheet" href="components/vanilla/card/card.css" />
</head>
<body>
  <button class="pkv-button pkv-button--primary">Click me</button>
  <input type="text" class="pkv-input" placeholder="Enter text...">
  
  <script type="module">
    import { createButton } from './components/vanilla/button/button.js';
    const btn = createButton('Dynamic', 'primary', () => alert('Hello!'));
    document.body.appendChild(btn);
  </script>
</body>
</html>
```

> **Tip:** Each vanilla component folder contains a `.css`, `.js`, and `.html` file. The CSS imports tokens automatically via `@import url('../../../tokens/tokens.css')`. If you move files, update the import paths.

---

### With Tailwind CSS

Import the provided `tailwind.config.js` into your project. It extends Tailwind with PEKAT VISION tokens under the `pkv-` prefix:

```js
// tailwind.config.js
const pkvConfig = require('./PEKAT-VISION-design-system/tailwind/tailwind.config.js');

module.exports = {
  content: ['./src/**/*.{html,js,jsx,vue}'],
  theme: {
    extend: {
      ...pkvConfig.theme.extend,
    },
  },
  plugins: [
    ...pkvConfig.plugins,
  ],
};
```

Then use the prefixed utilities in your markup:

```html
<button class="bg-pkv-accent text-white font-pkv font-semibold rounded-pkv-md px-4 py-2">
  Primary Action
</button>

<div class="bg-pkv-card shadow-pkv-sm rounded-pkv-lg p-6">
  <h2 class="text-pkv-text-primary text-pkv-lg font-semibold">Card Title</h2>
  <p class="text-pkv-text-secondary text-pkv-base mt-2">Card content goes here.</p>
</div>
```

Tailwind classes available:

| Category | Examples |
|----------|----------|
| Colors | `bg-pkv-bg`, `bg-pkv-accent`, `text-pkv-text-primary`, `border-pkv-border` |
| Status | `bg-status-feas`, `bg-status-devel`, `bg-status-sales`, `bg-status-onsite`, `bg-status-loaned` |
| Font | `font-pkv` |
| Radius | `rounded-pkv-sm`, `rounded-pkv-md`, `rounded-pkv-lg`, `rounded-pkv-xl`, `rounded-pkv-2xl`, `rounded-pkv-full` |
| Shadow | `shadow-pkv-sm`, `shadow-pkv-md`, `shadow-pkv-lg`, `shadow-pkv-xl` |
| Components | `btn-primary`, `btn-secondary`, `card` |

---

### React

Import JSX components from `components/react/`. Each component automatically imports its own CSS:

```jsx
import { PkvButton } from './PEKAT-VISION-design-system/components/react/Button.jsx';
import { PkvCard } from './PEKAT-VISION-design-system/components/react/Card.jsx';
import { PkvInput } from './PEKAT-VISION-design-system/components/react/Input.jsx';
import { PkvModal } from './PEKAT-VISION-design-system/components/react/Modal.jsx';
import { PkvTable } from './PEKAT-VISION-design-system/components/react/Table.jsx';
import { PkvStatusBadge } from './PEKAT-VISION-design-system/components/react/StatusBadge.jsx';
import { PkvPagination } from './PEKAT-VISION-design-system/components/react/Pagination.jsx';
import { PkvToast } from './PEKAT-VISION-design-system/components/react/ToastAlert.jsx';

function App() {
  return (
    <PkvCard title="Equipment Details">
      <PkvInput type="text" placeholder="Equipment name" />
      <PkvButton variant="primary">Save</PkvButton>
      <PkvStatusBadge status="feas">Feasibility</PkvStatusBadge>
    </PkvCard>
  );
}
```

> **Note:** Make sure your build tool (Vite, Webpack, etc.) handles `.css` imports inside JSX files.

---

### Vue

Import Single File Components (SFC) from `components/vue/`. Each `.vue` file encapsulates its template, logic, and auto-loads its CSS:

```vue
<script setup>
import PkvButton from './PEKAT-VISION-design-system/components/vue/PkvButton.vue';
import PkvCard from './PEKAT-VISION-design-system/components/vue/PkvCard.vue';
import PkvInput from './PEKAT-VISION-design-system/components/vue/PkvInput.vue';
import PkvModal from './PEKAT-VISION-design-system/components/vue/PkvModal.vue';
import PkvTable from './PEKAT-VISION-design-system/components/vue/PkvTable.vue';
import PkvDropdown from './PEKAT-VISION-design-system/components/vue/PkvDropdown.vue';
import PkvPagination from './PEKAT-VISION-design-system/components/vue/PkvPagination.vue';
</script>

<template>
  <PkvCard title="Project Settings">
    <PkvInput type="text" placeholder="Project name" />
    <PkvDropdown
      :items="['Classifier', 'Detector', 'Anomaly']"
      placeholder="Select type"
    />
    <PkvButton variant="primary">Create Project</PkvButton>
  </PkvCard>
</template>
```

> **Note:** Vue components use the same CSS classes and design tokens as vanilla components, ensuring visual consistency across frameworks.

---

## Quick Start Snippet

Get a page running in under a minute:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>PEKAT VISION Quick Start</title>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="tokens/tokens.css" />
  <link rel="stylesheet" href="components/vanilla/button/button.css" />
  <link rel="stylesheet" href="components/vanilla/card/card.css" />
  <link rel="stylesheet" href="components/vanilla/input/input.css" />
  <style>
    body {
      margin: 0;
      padding: 40px;
      background: var(--pkv-bg);
      font-family: var(--pkv-font-family);
    }
  </style>
</head>
<body>
  <div class="pkv-card" style="max-width: 600px;">
    <div class="pkv-card__header">
      <div>
        <h2 class="pkv-card__title">Quick Start</h2>
        <p class="pkv-card__note">Your first PEKAT VISION component.</p>
      </div>
    </div>
    <input type="text" class="pkv-input" placeholder="Type something..." style="margin-bottom: 12px;">
    <button class="pkv-button pkv-button--primary">Get Started</button>
  </div>
</body>
</html>
```

Save this as `quick-start.html` at the root of `PEKAT-VISION-design-system/` and open it in your browser.

---

## Next Steps

- Browse the **[Component Gallery](component-gallery.html)** to see all components in action.
- Read the **[Brand Guidelines](brand-guidelines.md)** for logo, color, and typography rules.
- Check the **[Tokens Reference](../tokens/tokens-reference.md)** for the full design token catalog.
