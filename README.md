# Web Components

A monorepo with packages for web projects by @available.pictures.

## Structure

```
├── apps/
│   └── storybook/                 # Storybook app for UI kit development
└── packages/
    ├── oxlint-plugin-config/      # Common configs for oxlint
    ├── shadcn/                    # Distributing `shadcn/ui` bundled package
    ├── typescript-plugin-config/  # Common configs for typescript
    └── ui/                        # Shared UI kit for web projects by @available.pictures
```

## Quick Start

| Command              | Description                           |
| -------------------- | ------------------------------------- |
| `npm install`        | Install dependencies                  |
| `npm start`          | Start the all packages                |
| `npm run catch`      | Get neccessary components of packages |
| `npm run build`      | Build the package                     |
| `npm run lint`       | Code linting                          |
| `npm run lint:fix`   | Auto-fix lint issues                  |
| `npm run format`     | Format check                          |
| `npm run format:fix` | Format code                           |
| `npm run typecheck`  | TypeScript type checking              |

> If you need use command only for selected package you can use: `npm run {command} -- --filter="./path/to/package"`.
>
> Example: `npm run build -- --filter="./packages/ui"`
