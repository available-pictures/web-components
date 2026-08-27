import pluginBabel from "@rolldown/plugin-babel";
import { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "tsdown";

export default defineConfig({
  plugins: [
    pluginBabel({
      // Use the React compiler preset to handle JSX and other React@19 specific transformations
      presets: [reactCompilerPreset()],
    }),
  ],
  entry: ["src/index.ts"],
  // Do not support legacy browsers, so we can use ESM format only
  format: ["esm"],
  dts: true,
  clean: true,
  sourcemap: true,
  unbundle: true,
  treeshake: true,
  copy: ["src/styles", "package.json", "README.md"],
  deps: {
    neverBundle: true,
  },
});
