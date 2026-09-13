# @available-pictures/typescript-plugin-config

Shared TypeScript configuration for the `available-pictures` projects.

## Installation

```bash
npm install --save-dev @available-pictures/typescript-plugin-config
```

## Usage

Extend one of the exported presets in your `tsconfig.json`:

```json
{
  "extends": "@available-pictures/typescript-plugin-config/tsconfig.json"
}
```

## Available presets

| Preset | Path                     | Description                   |
| ------ | ------------------------ | ----------------------------- |
| Base   | `./tsconfig.common.json` | Common Web TypeScript config  |
| Node   | `./tsconfig.node.json`   | Common Node TypeScript config |
| React  | `./tsconfig.react.json`  | React TypeScript config       |
| Lib    | `./tsconfig.lib.json`    | Config for imports modules    |
| Types  | `./tsconfig.types.json`  | Strict type checks            |

## Composition

Presets are composable, for example:

```json
{
  "extends": [
    "@available-pictures/typescript-plugin-config/tsconfig.common.json",
    "@available-pictures/typescript-plugin-config/tsconfig.types.json",
    "@available-pictures/typescript-plugin-config/tsconfig.lib.json"
  ]
}
```
