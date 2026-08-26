# @available-pictures/ui

Shared UI kit for web projects, built on **shadcn/ui** and **@base-ui/react**.

## Purpose

A centralized library of reusable React components, hooks, and styles used by all applications in the monorepo (`apps/web`, `apps/storybook`, etc.) and external apps.

## Tech Stack

- **React 19** — components and primitives
- **@base-ui/react** — accessible primitives (Button, etc.)
- **Tailwind CSS 4** — utility classes
- **class-variance-authority** — component variants
- **clsx + tailwind-merge** — conditional classes (`cn`)
- **lucide-react** — icons
- **tsdown** — library build tool

## Structure

```
packages/ui/
├── src/
│   ├── components/         # Exports of all components
│   ├── core/               # Source with shadcn ui (basic components)
│   ├── external/           # Custom components
│   ├── hooks/              # Custom hooks
│   ├── lib/                # Custom library methods
│   └── styles/             # Global styles, themes, Tailwind
└── dist/                   # Build output
```

## Installation

The package is part of the monorepo and is connected via **npm workspaces**. When you install dependencies from the repo root, it is available automatically:

```bash
npm install
```

## Building

```bash
npm run build
```

The build output goes to `dist/`. During development, components are imported directly from `src/` via workspace aliases.

## Using in Applications

### Importing Components

```tsx
import { Button } from "@available-pictures/ui/button";
```

### Importing Styles

```tsx
import "@available-pictures/ui/styles.css";
// or importing only needed part of css (ex. fonts)
import "@available-pictures/ui/styles/fonts.css";
```

## Adding a New Component

```bash
cd packages/ui
npx shadcn@latest add input
```

After adding a component:

1. Export it from `src/components/index.ts`:

```ts
export { Input } from "./input";
```

2. If needed, add additional external dependencies to `tsdown.config.ts`.

## Notes

- `peerDependencies` include `react`, `react-dom`, `@base-ui/react`, etc. - they are not bundled.
- CSS files are copied to `dist/styles/` without processing, because Tailwind compilation happens in consuming applications.

## Useful Links

- [shadcn/ui](https://ui.shadcn.com)
- [@base-ui/react](https://base-ui.com)
