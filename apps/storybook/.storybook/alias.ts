import path from "node:path";
import url from "url";

const isProduction = process.env.NODE_ENV === "production";

const CURRENT_DIRECTORY = path.dirname(url.fileURLToPath(import.meta.url));
const PACKAGES = path.resolve(CURRENT_DIRECTORY, "../../../packages");
const SOURCE = isProduction ? "dist" : "src";

export default [
  {
    find: /^@available-pictures\/ui\/styles\/(.+)$/,
    replacement: path.resolve(PACKAGES, "ui", SOURCE, "styles", "$1"),
  },
  {
    find: /^@available-pictures\/ui\/(.+)$/,
    replacement: path.resolve(
      PACKAGES,
      "ui",
      SOURCE,
      isProduction ? "index.mjs" : "index.ts",
    ),
  },
  {
    find: /^@(?:available-pictures\/shadcn|workspace\/ui)\/(.+)$/,
    replacement: path.resolve(PACKAGES, "shadcn", SOURCE, "$1"),
  },
];
