import process from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import VERSIONS from "./_version.js";

const EXCLUDE_FILES = [".gitignore", ".gitkeep"];
const DIRECTORIES = ["src/components", "src/hooks", "src/lib"];

function hasNonGitFiles(dir) {
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    console.info("start checking directory", `"${dir}"`, "...");

    for (const entry of entries) {
      if (EXCLUDE_FILES.some((exclude) => entry.name.startsWith(exclude))) {
        continue;
      }

      if (entry.isDirectory()) {
        if (hasNonGitFiles(path.join(dir, entry.name))) {
          console.warn("start repository has any files in", dir);

          return true;
        }
      } else {
        console.warn("start repository has any files in", dir);

        return true;
      }
    }

    console.info("start repository no has any files in", dir);

    return false;
  } catch {
    return false;
  }
}

const hasFiles = DIRECTORIES.map((folder) => hasNonGitFiles(folder)).every((value) =>
  Boolean(value),
);

if (!hasFiles) {
  console.log("start command shadcn add...");

  try {
    process.execSync(`npx -y shadcn@${VERSIONS.ROOT} add -aoy`, {
      stdio: "inherit",
      shell: true,
    });
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
} else {
  console.log("start skip shadcn initialize");
}
