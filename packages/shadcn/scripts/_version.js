import fs from "node:fs";
import path from "node:path";
import url from "node:url";

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST_PACKAGE = path.resolve(ROOT, "dist", "package.json");
const ROOT_PACKAGE = path.resolve(ROOT, "package.json");

function getVersion(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf8");
    const json = JSON.parse(content);
    return json.version || null;
  } catch {
    return null;
  }
}

export default {
  DIST: getVersion(DIST_PACKAGE),
  ROOT: getVersion(ROOT_PACKAGE),
};
