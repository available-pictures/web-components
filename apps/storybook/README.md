# Storybook

Storybook app for visual development, documentation, and testing of components from `@available-pictures/ui`.

## Purpose

- Develop UI components in isolation
- Visual testing via stories
- Document component APIs (argTypes, controls)
- A11y checks and visual regression testing

## Running

```bash
# Storybook dev server at http://localhost:6006
npm run dev

# Build static Storybook bundle
npm run build
```

## Structure

```
apps/storybook/
├── src/
│   └── stories/           # Component stories
├── .storybook/
│   ├── main.ts            # Storybook configuration
│   └── preview.tsx        # Global parameters, style imports
└── vite.config.ts         # Vite config with aliases
```

## Adding Components

```bash
# Add a component to the UI kit
cd packages/ui
npx shadcn@latest add button
```

## Imports

Storybook uses workspace aliases defined in `vite.config.ts`:

```ts
resolve: {
  alias: [
    { find: "@workspace/ui", replacement: "../../packages/ui/src" },
    { find: "@available-pictures/ui", replacement: "../../packages/ui/src" },
  ],
}
```

This allows importing components directly from `src`:

```tsx
import { Button } from "@available-pictures/ui/components/button";
import "@available-pictures/ui/styles/globals.css";
```

## Using the UI Kit

```tsx
import { Button } from "@available-pictures/ui/components/button";
import "@available-pictures/ui/styles/globals.css";

export default function App() {
  return <Button>Click me</Button>;
}
```

## Adding a Story for a New Component

1. Create `src/stories/<Category>/<Component>.stories.tsx`
2. Export the `default` meta object and stories:

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@available-pictures/ui/components/button";

const meta = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline", "secondary", "ghost", "destructive", "link"],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
```

## Linting and Formatting

```bash
npm run lint
npm run prettier:fix
```

## TypeScript

TypeScript configuration is in `tsconfig.app.json`. It includes:

- `paths` alias for `@available-pictures/ui/*`
- Type declaration for `@available-pictures/ui/styles/*.css`

## Testing

Storybook is integrated with Vitest + Playwright for browser tests:

```bash
npm run test
```

Test configuration is in `vite.config.ts` under `test.projects`.

## Useful Links

- [Storybook docs](https://storybook.js.org/docs)
