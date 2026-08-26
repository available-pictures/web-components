import pluginBabel from "@rolldown/plugin-babel";
import { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "tsdown";

export default defineConfig({
  plugins: [
    pluginBabel({
      presets: [reactCompilerPreset()],
    }),
  ],
  entry: ["src/**/*.(ts|tsx)"],
  format: ["esm"],
  dts: true,
  clean: true,
  sourcemap: false,
  unbundle: true,
  treeshake: true,
  copy: ["src/styles", "package.json", "README.md"],
  deps: {
    neverBundle: ["react", "react-dom"],
  },
});
