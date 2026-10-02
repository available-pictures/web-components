import fs from "node:fs";
import path from "node:path";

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

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n");
}

/** ^1.2.3 -> ^1.2.4, ~1.2.3 -> ~1.2.4, 1.2.3 -> 1.2.4 */
function bumpPatch(version) {
  const m = String(version).match(/^(\d+)\.(\d+)\.(\d+)/);
  if (!m) {
    return version;
  }
  return `${m[1]}.${m[2]}.${Number(m[3]) + 1}`;
}

/** Keep semver prefix (^, ~, workspace:, workspace:^ etc.) when rewriting a dep ref. */
function rewriteDepRef(current, newVersion) {
  if (typeof current !== "string") {
    return current;
  }

  if (current.startsWith("workspace:")) {
    const rest = current.slice("workspace:".length);
    // workspace:*, workspace:^, workspace:~ -> keep as-is
    if (rest === "*" || rest === "^" || rest === "~") {
      return current;
    }
    const prefix = rest.match(/^\D*/)?.[0] ?? "";
    return `workspace:${prefix}${newVersion}`;
  }

  const prefix = current.match(/^\D*/)?.[0] ?? "";
  return `${prefix}${newVersion}`;
}

/**
 * Updates the shadcn package version and every package.json
 * that references it directly.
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

  writeJson(mainPkgPath, mainPkg);
  console.log(`  ${mainPkgPath}: version -> ${NEW_VERSION}`);

  const directDependents = [];
  let total = 0;

  for (const filePath of walk(".")) {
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

    writeJson(filePath, pkg);
    total++;

    if (pkg.name) {
      directDependents.push(pkg.name);
    }
  }

  console.log(`Updated ${total} additional package.json file(s).`);
  return directDependents;
}

/**
 * Loads every workspace package.json into a name -> { path, pkg } map.
 */
function loadWorkspacePackages() {
  const packages = new Map();

  for (const filePath of walk(".")) {
    const pkg = JSON.parse(fs.readFileSync(filePath, "utf8"));
    if (!pkg.name) {
      continue;
    }
    packages.set(pkg.name, { path: filePath, pkg });
  }

  return packages;
}

/**
 * Builds a reverse dependency graph (only for workspace-internal names).
 */
function buildDependentsGraph(packages) {
  const dependents = new Map();

  for (const [name, { pkg }] of packages) {
    for (const field of DEP_FIELDS) {
      for (const depName of Object.keys(pkg[field] || {})) {
        if (depName === name) {
          continue;
        }
        if (!packages.has(depName)) {
          continue;
        }

        if (!dependents.has(depName)) {
          dependents.set(depName, new Set());
        }
        dependents.get(depName).add(name);
      }
    }
  }

  return dependents;
}

/**
 * Bumps patch versions of every workspace that (transitively) depends on
 * PKG_NAME, and rewrites their intra-workspace dependency references.
 *
 * Pure Node.js — no `npm version` shell-outs, no git tags.
 */
function bumpWorkspaces() {
  const packages = loadWorkspacePackages();
  const dependents = buildDependentsGraph(packages);

  // BFS over the reverse graph, starting from PKG_NAME.
  const toBump = [];
  const visited = new Set([PKG_NAME]);
  const queue = [PKG_NAME];

  while (queue.length) {
    const current = queue.shift();
    for (const dependent of dependents.get(current) ?? []) {
      if (visited.has(dependent)) {
        continue;
      }
      visited.add(dependent);
      toBump.push(dependent);
      queue.push(dependent);
    }
  }

  if (toBump.length === 0) {
    console.log("No dependent workspaces to bump.");
    return;
  }

  // 1) Bump patch version of each transitive dependent.
  const bumped = new Map(); // name -> new version
  for (const name of toBump) {
    const entry = packages.get(name);
    const oldVersion = entry.pkg.version;
    const newVersion = bumpPatch(oldVersion);

    entry.pkg.version = newVersion;
    bumped.set(name, newVersion);

    console.log(`  ${entry.path}: ${name} ${oldVersion} -> ${newVersion}`);
  }

  // 2) Rewrite dep refs pointing at any bumped package.
  const changed = new Set(toBump);

  for (const [name, { pkg }] of packages) {
    for (const field of DEP_FIELDS) {
      const deps = pkg[field];
      if (!deps) {
        continue;
      }

      for (const [depName, newVersion] of bumped) {
        const current = deps[depName];
        if (!current) {
          continue;
        }

        const updated = rewriteDepRef(current, newVersion);
        if (updated !== current) {
          deps[depName] = updated;
          changed.add(name);
        }
      }
    }
  }

  // 3) Persist everything that changed.
  for (const name of changed) {
    const entry = packages.get(name);
    writeJson(entry.path, entry.pkg);
  }

  console.log(`Bumped ${toBump.length} workspace(s).`);
}

const directDependents = updatePackageVersions();
console.log(`Direct dependents: ${directDependents.length}`);

bumpWorkspaces();
