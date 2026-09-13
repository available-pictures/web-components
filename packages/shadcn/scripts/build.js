import process from "node:child_process";
import path from "node:path";
import url from "node:url";

import VERSIONS from "./_version.js";

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

if (!VERSIONS.ROOT) {
  console.error("build could not find version in package.json");
  process.exit(1);
}

try {
  if (VERSIONS.DIST !== VERSIONS.ROOT) {
    console.log(
      `build version changed: ${VERSIONS.DIST || "(unknown)"} to ${VERSIONS.ROOT}. Rebuilding...`,
    );
    process.execSync("npx tsdown", { stdio: "inherit", cwd: ROOT });
  } else {
    console.log(`build skip with version ${VERSIONS.DIST}...`);
  }
} catch {
  console.log(`build distributable not found. Building...`);
  process.execSync("npx tsdown", { stdio: "inherit", cwd: ROOT });
}
