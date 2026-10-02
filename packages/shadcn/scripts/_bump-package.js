const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const PKG_NAME = "@available-pictures/shadcn";
const NEW_VERSION = process.env.NEW_VERSION;

const DEP_FIELDS = ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"];

const IGNORE_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next", "coverage"]);

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (IGNORE_DIRS.has(entry.name)) {
        continue;
      }

      walk(path.join(dir, entry.name), files);
    } else if (entry.isFile() && entry.name === "package.json") {
      files.push(path.join(dir, entry.name));
    }
  }

  return files;
}

/**
 * Updates the shadcn package version and all packages
 * that depend on it.
 */
function updatePackageVersions() {
  if (!NEW_VERSION) {
    throw new Error("NEW_VERSION environment variable is required");
  }

  const mainPkgPath = "./packages/shadcn/package.json";
  const mainPkg = JSON.parse(fs.readFileSync(mainPkgPath, "utf8"));

  mainPkg.version = NEW_VERSION;

  if (mainPkg.dependencies?.shadcn) {
    mainPkg.dependencies.shadcn = NEW_VERSION;
  }

  fs.writeFileSync(mainPkgPath, JSON.stringify(mainPkg, null, 2) + "\n");

  console.log(`  ${mainPkgPath}: version -> ${NEW_VERSION}`);

  const workspaces = [];
  const files = walk(".");
  let total = 0;

  for (const filePath of files) {
    if (path.resolve(filePath) === path.resolve(mainPkgPath)) {
      continue;
    }

    const pkg = JSON.parse(fs.readFileSync(filePath, "utf8"));
    let changed = false;

    for (const field of DEP_FIELDS) {
      if (pkg[field]?.[PKG_NAME] && pkg[field][PKG_NAME] !== NEW_VERSION) {
        const oldVersion = pkg[field][PKG_NAME];

        pkg[field][PKG_NAME] = NEW_VERSION;

        console.log(`  ${filePath}: ${field}[${PKG_NAME}] ${oldVersion} -> ${NEW_VERSION}`);

        changed = true;
      }
    }

    if (!changed) {
      continue;
    }

    fs.writeFileSync(filePath, JSON.stringify(pkg, null, 2) + "\n");

    total++;

    if (pkg.name) {
      workspaces.push(pkg.name);
    }
  }

  console.log(`Updated ${total} additional package.json file(s).`);

  return workspaces;
}

/**
 * Bumps patch versions of workspaces that depend on shadcn.
 */
function bumpWorkspaces(workspaces) {
  for (const workspace of workspaces) {
    console.log(`Bumping ${workspace}...`);

    execFileSync("npm", ["version", "patch", `--workspace=${workspace}`, "--no-git-tag-version"], {
      stdio: "inherit",
    });
  }
}

const workspaces = updatePackageVersions();

bumpWorkspaces(workspaces);
