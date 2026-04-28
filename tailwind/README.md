# PEKAT VISION Tailwind Config

This package provides a Tailwind CSS configuration for the PEKAT VISION Design System. It extends the default Tailwind theme with PEKAT-specific design tokens.

Created by **David Žitník**.

## Installation

1. Install Tailwind CSS and this config in your project:

```bash
npm install -D tailwindcss
```

2. Copy or reference `tailwind.config.js` from this directory into your project root, or import and extend it.

3. Add the paths to all of your template files in your `tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx,vue}",
    // add your template paths here
  ],
  presets: [require('./path/to/PEKAT-VISION-design-system/tailwind/tailwind.config.js')],
  theme: {
    extend: {},
  },
};
```

Or, import and merge manually:

```js
const pkvConfig = require('./path/to/PEKAT-VISION-design-system/tailwind/tailwind.config.js');

module.exports = {
  content: ["./src/**/*.{html,js,jsx,ts,tsx,vue}"],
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

4. Add the Tailwind directives to your CSS:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## Usage Examples

### Colors

```html
<!-- Background colors -->
<div class="bg-pkv-bg">...</div>
<div class="bg-pkv-accent">...</div>
<div class="bg-pkv-card">...</div>

<!-- Text colors -->
<p class="text-pkv-text-primary">Primary text</p>
<p class="text-pkv-text-secondary">Secondary text</p>
<p class="text-pkv-text-muted">Muted text</p>

<!-- Status colors -->
<span class="text-status-feas">Feasible</span>
<span class="text-status-devel">Development</span>
<span class="text-status-sales">Sales</span>
<span class="text-status-onsite">Onsite</span>
<span class="text-status-loaned">Loaned</span>

<!-- Feedback colors -->
<div class="text-pkv-error">Error message</div>
<div class="text-pkv-success">Success message</div>
```

### Border Radius

```html
<div class="rounded-pkv-sm">...</div>
<div class="rounded-pkv-md">...</div>
<div class="rounded-pkv-lg">...</div>
<div class="rounded-pkv-xl">...</div>
<div class="rounded-pkv-2xl">...</div>
<div class="rounded-pkv-full">...</div>
```

### Box Shadow

```html
<div class="shadow-pkv-sm">...</div>
<div class="shadow-pkv-md">...</div>
<div class="shadow-pkv-lg">...</div>
<div class="shadow-pkv-xl">...</div>
```

### Font Family

```html
<p class="font-pkv">Text in Montserrat</p>
```

### Max Width

```html
<div class="max-w-content">...</div>
```

### Component Classes

The config also registers component classes via a plugin:

```html
<button class="btn-primary">Primary Button</button>
<button class="btn-secondary">Secondary Button</button>
<div class="card">Card content</div>
```

## Extending the Default Theme

This configuration uses Tailwind's `extend` feature, so all default Tailwind utilities remain available. The PEKAT tokens are added alongside the defaults rather than replacing them.
