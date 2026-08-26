# @available-pictures/oxlint-plugin-config

Shared oxlint configuration for the `available-pictures` projects.

## Installation

```bash
npm install --save-dev @available-pictures/oxlint-plugin-config
```

## Usage

Import a common preset:

```ts
// oxlint.config.ts
import common from "@available-pictures/oxlint-plugin-config/common";

export default defineConfig({ extends: [common] });
```

Import a React-specific preset:

```ts
// oxlint.config.ts
import common from "@available-pictures/oxlint-plugin-config/common";
import react from "@available-pictures/oxlint-plugin-config/react";

export default defineConfig({ extends: [common, react] });
```

## Exports

| Export | Path       | Description          |
| ------ | ---------- | -------------------- |
| Common | `./common` | Common rules         |
| React  | `./react`  | React-specific rules |
