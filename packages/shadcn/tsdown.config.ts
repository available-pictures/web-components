import { defineConfig } from "tsdown";

export default defineConfig({
  plugins: [
    // Some frameworks doesn't works with React Compiler (@astrojs/react) without add plugin of React Compiler in this framework.
    //
    // import pluginBabel from "@rolldown/plugin-babel";
    // import { reactCompilerPreset } from "@vitejs/plugin-react";
    //
    // pluginBabel({
    //   // Use the React compiler preset to handle JSX and other React@19 specific transformations
    //   presets: [reactCompilerPreset()],
    // }),
  ],
  entry: ["src/**/*.(ts|tsx)"],
  // Do not support legacy browsers, so we can use ESM format only
  format: ["esm"],
  dts: true,
  clean: true,
  sourcemap: false,
  unbundle: true,
  treeshake: true,
  copy: ["src/styles"],
  deps: {
    neverBundle: ["react", "react-dom"],
  },
});
