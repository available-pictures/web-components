import { defineConfig } from "tsdown";

export default defineConfig({
  plugins: [
    // Some frameworks doesn't works with React Compiler (@astrojs/react)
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
