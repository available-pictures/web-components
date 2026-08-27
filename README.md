# Web Components

A monorepo with a shared UI kit based on **shadcn/ui** and applications that consume it.

## Tech Stack

- **Turborepo** — task orchestration across packages
- **React** — frontend framework
- **TypeScript** — type safety
- **Storybook** — component development and visual testing

## Structure

```
├── apps/
│   └── storybook/   # Storybook app for UI component development
└── packages/
│   ├── oxlint-plugin-config/      # Common configs for oxlint
│   ├── typescript-plugin-config/  # Common configs for typescript
    └── ui/                        # UI kit (@available-pictures/ui)
```

## Quick Start

| Command                | Description              |
| ---------------------- | ------------------------ |
| `npm install`          | Install dependencies     |
| `npm start`            | Start the all packages   |
| `npm run build`        | Build the package        |
| `npm run lint`         | Code linting             |
| `npm run lint:fix`     | Auto-fix lint issues     |
| `npm run prettier`     | Format check             |
| `npm run prettier:fix` | Format code              |
| `npm run typecheck`    | TypeScript type checking |

> If you need use command only for selected package you can use: `npm run {command} -- --filter="./path/to/package"`.
>
> Example: `npm run build -- --filter="./packages/ui"`
