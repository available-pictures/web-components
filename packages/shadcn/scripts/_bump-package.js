import fs from "node:fs";
import path from "node:path";

const PKG_NAME = "@available-pictures/shadcn";
const NEW_VERSION = process.env.NEW_VERSION;
const UPDATE_CHANGELOG = process.argv.includes("--changelog");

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
  const match = String(version).match(/^(\d+)\.(\d+)\.(\d+)/);

  if (!match) {
    return version;
  }

  return `${match[1]}.${match[2]}.${Number(match[3]) + 1}`;
}

/** Keep semver prefixes and workspace protocol when rewriting a dependency. */
function rewriteDepRef(current, newVersion) {
  if (typeof current !== "string") {
    return current;
  }

  if (current.startsWith("workspace:")) {
    const rest = current.slice("workspace:".length);

    // Preserve workspace:*, workspace:^ and workspace:~.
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
 * Adds a changelog entry after the package heading.
 * Creates CHANGELOG.md if it does not exist.
 */
function updateChangelog(packagePath, packageName, packageVersion, oldVersion) {
  if (!UPDATE_CHANGELOG || !packageName) {
    return;
  }

  const changelogPath = path.join(path.dirname(packagePath), "CHANGELOG.md");
  const heading = `# ${packageName}`;

  let changelog = fs.existsSync(changelogPath)
    ? fs.readFileSync(changelogPath, "utf8")
    : `${heading}\n`;

  const entry = [
    `## ${packageVersion}`,
    "",
    "### Patch Changes",
    "",
    `- Updated shadcn@${oldVersion} to shadcn@${NEW_VERSION}`,
  ].join("\n");

  // Avoid inserting the same entry twice.
  if (
    changelog.includes(`## ${packageVersion}\n`) &&
    changelog.includes(`- Updated shadcn@${oldVersion} to shadcn@${NEW_VERSION}`)
  ) {
    return;
  }

  const headingIndex = changelog.indexOf(heading);

  if (headingIndex !== -1) {
    const insertIndex = headingIndex + heading.length;

    changelog =
      changelog.slice(0, insertIndex) +
      "\n\n" +
      entry +
      "\n\n" +
      changelog.slice(insertIndex).trimStart();
  } else {
    changelog = `${heading}\n\n${entry}\n\n${changelog.trimStart()}`;
  }

  fs.writeFileSync(changelogPath, changelog.trimEnd() + "\n");

  console.log(`  ${changelogPath}: added ${packageVersion}`);
}

/**
 * Updates the shadcn package version and every package.json
 * that references it directly.
 */
function updatePackageVersions(oldVersion) {
  const mainPkgPath = "./packages/shadcn/package.json";
  const mainPkg = JSON.parse(fs.readFileSync(mainPkgPath, "utf8"));

  mainPkg.version = NEW_VERSION;

  if (mainPkg.dependencies?.shadcn) {
    mainPkg.dependencies.shadcn = NEW_VERSION;
  }

  writeJson(mainPkgPath, mainPkg);

  updateChangelog(mainPkgPath, mainPkg.name ?? PKG_NAME, NEW_VERSION, oldVersion);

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
        const previousRef = pkg[field][PKG_NAME];

        pkg[field][PKG_NAME] = NEW_VERSION;

        console.log(`  ${filePath}: ${field}[${PKG_NAME}] ${previousRef} -> ${NEW_VERSION}`);

        changed = true;
      }
    }

    if (!changed) {
      continue;
    }

    writeJson(filePath, pkg);

    updateChangelog(filePath, pkg.name, pkg.version, oldVersion);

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
 * Builds a reverse dependency graph for workspace-internal packages.
 */
function buildDependentsGraph(packages) {
  const dependents = new Map();

  for (const [name, { pkg }] of packages) {
    for (const field of DEP_FIELDS) {
      for (const depName of Object.keys(pkg[field] || {})) {
        if (depName === name || !packages.has(depName)) {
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
 * Bumps patch versions of every workspace that transitively depends on
 * PKG_NAME, rewrites their intra-workspace dependency references,
 * and updates their changelogs when --changelog is provided.
 */
function bumpWorkspaces(oldVersion) {
  const packages = loadWorkspacePackages();
  const dependents = buildDependentsGraph(packages);

  // BFS over the reverse graph, starting from PKG_NAME.
  const toBump = [];
  const visited = new Set([PKG_NAME]);
  const queue = [PKG_NAME];

  while (queue.length > 0) {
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

  // 1. Bump patch versions of transitive dependents.
  const bumped = new Map();

  for (const name of toBump) {
    const entry = packages.get(name);
    const previousVersion = entry.pkg.version;
    const newVersion = bumpPatch(previousVersion);

    entry.pkg.version = newVersion;
    bumped.set(name, newVersion);

    updateChangelog(entry.path, name, newVersion, oldVersion);

    console.log(`  ${entry.path}: ${name} ${previousVersion} -> ${newVersion}`);
  }

  // 2. Rewrite dependency references pointing to bumped packages.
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

  // 3. Persist all packages whose manifests changed.
  for (const name of changed) {
    const entry = packages.get(name);
    writeJson(entry.path, entry.pkg);
  }

  console.log(`Bumped ${toBump.length} workspace(s).`);
}

function main() {
  if (!NEW_VERSION) {
    throw new Error("NEW_VERSION environment variable is required");
  }

  const mainPkgPath = "./packages/shadcn/package.json";
  const mainPkg = JSON.parse(fs.readFileSync(mainPkgPath, "utf8"));
  const oldVersion = mainPkg.version;

  if (oldVersion === NEW_VERSION) {
    console.log(`shadcn is already at version ${NEW_VERSION}.`);
    return;
  }

  const directDependents = updatePackageVersions(oldVersion);

  console.log(`Direct dependents: ${directDependents.length}`);

  bumpWorkspaces(oldVersion);
}

main();
