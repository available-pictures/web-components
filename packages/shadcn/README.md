# @available-pictures/shadcn

Package for distributing shadcn/ui components as an npm package.

## Usage

Import components, hooks, lib utilities, and styles as needed:

```ts
// Components
import { Button } from "@available-pictures/shadcn/components/button";
// Hooks
import { useMobile } from "@available-pictures/shadcn/hooks/use-mobile";
// Lib
import { cn } from "@available-pictures/shadcn/lib/utils";

// Styles
import "@available-pictures/shadcn/styles/default.css";
```

## Available Exports

- `./components/*` - Pre-built shadcn/ui components (`.mjs`)
- `./hooks/*` - Pre-built shadcn/ui hooks (`.mjs`)
- `./lib/*` - Shared utility functions from shadcn/ui (`.mjs`)
- `./styles/*` - CSS styles, including Tailwind layers, fonts, and themes

## Development

### Commands

| Command         | Description                                              |
| --------------- | -------------------------------------------------------- |
| `npm run catch` | Fetch components from `@shadcn/ui`                       |
| `npm run start` | Alias for `npm run catch` for turborepo monorepo command |
| `npm run build` | Bundle library                                           |

### Catch

This command runs `shadcn add -aoy` using the version specified in `package.json` to sync all available components and functions into `./src/*` from `@shadcn/ui`.

```sh
npm run catch
```

> **Note:** Do not modify components directly in `./src`. Treat this package as a source of truth and only use it in downstream packages or applications.

### Build

The build process uses `tsdown` to compile and bundle the package. It emits ESM modules with TypeScript declarations and copies styles and assets to `./dist`.

```sh
npm run build
```

> **Note:** The distributable output is generated in `./dist`.

## Default Configuration

Since `shadcn/ui@4.19.0`, library sets this configuration by default:

- **Style:** `base-nova`
- **Tailwind:** Uses CSS variables with `neutral` base color
- **Icons:** `lucide-react`
- **RTL:** Enabled

## Library configuration

- **React Compiler:** Enabled via Babel preset during build (see: https://tsdown.dev/recipes/react-support#enabling-react-compiler)
- **.css:** Divide `globals.css` to separated `.css`-files

## Notes

- `peerDependencies` (`react`, `react-dom`) are not bundled and must be installed in the consuming project.
- `./styles` contains separated CSS layers, fonts, and themes for selective imports in downstream packages or applications.
- The package is built as unbundled ESM for optimal tree-shaking.

## Useful Links

- [shadcn/ui](https://ui.shadcn.com)
- [@base-ui/react](https://base-ui.com)
- [tsdown](https://tsdown.dev/)
