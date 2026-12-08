#!/usr/bin/env node

import { execSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

function collectFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

function readAllDistText(distDir) {
  return collectFiles(distDir)
    .filter((file) => /\.(js|css|html|json|txt|svg)$/i.test(file))
    .map((file) => ({
      file: path.relative(distDir, file),
      content: readFileSync(file, "utf8"),
    }));
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(`Confidentiality check failed: ${message}`);
  }
}

function injectArrayFixtures(source, exportName, fixturesLiteral, sentinelId) {
  const declRegex = new RegExp(`(export\\s+const\\s+${exportName}\\s*:[^=]+=\\s*\\[)`);
  const match = declRegex.exec(source);
  assert(match !== null, `Could not locate declaration for ${exportName}`);

  const openBracketIdx = match.index + match[0].length - 1;
  let depth = 0;
  let closeBracketIdx = -1;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;
  let escaped = false;

  for (let i = openBracketIdx; i < source.length; i++) {
    const ch = source[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === "\\") {
      escaped = true;
      continue;
    }
    if (inSingle) {
      if (ch === "'") inSingle = false;
      continue;
    }
    if (inDouble) {
      if (ch === '"') inDouble = false;
      continue;
    }
    if (inTemplate) {
      if (ch === "`") inTemplate = false;
      continue;
    }
    if (ch === "'") {
      inSingle = true;
    } else if (ch === '"') {
      inDouble = true;
    } else if (ch === "`") {
      inTemplate = true;
    } else if (ch === "[") {
      depth++;
    } else if (ch === "]") {
      depth--;
      if (depth === 0) {
        closeBracketIdx = i;
        break;
      }
    }
  }

  assert(closeBracketIdx !== -1, `Could not find closing bracket for ${exportName}`);
  const inner = source.slice(openBracketIdx + 1, closeBracketIdx).trim();
  const separator = inner.length === 0 ? "\n" : inner.endsWith(",") ? "\n" : ",\n";
  const updated =
    source.slice(0, closeBracketIdx) +
    separator +
    fixturesLiteral +
    "\n" +
    source.slice(closeBracketIdx);

  assert(
    updated !== source && updated.includes(sentinelId),
    `Fixture injection failed for ${exportName}`
  );
  return updated;
}

function main() {
  const tempDir = mkdtempSync(path.join(os.tmpdir(), "mission-2028-confidentiality-"));
  try {
    for (const item of [
      "package.json",
      "vite.config.ts",
      "tsconfig.json",
      "tsconfig.app.json",
      "tsconfig.node.json",
      "postcss.config.js",
      "tailwind.config.ts",
      "index.html",
      "scripts",
      "public",
      "src",
    ]) {
      const srcPath = path.join(ROOT_DIR, item);
      if (existsSync(srcPath)) {
        cpSync(srcPath, path.join(tempDir, item), { recursive: true });
      }
    }

    symlinkSync(path.join(ROOT_DIR, "node_modules"), path.join(tempDir, "node_modules"), "dir");

    // 1. Inject synthetic published, draft, and archived sentinels into all three content modules
    const researchPath = path.join(tempDir, "src/content/research.ts");
    const researchOrig = readFileSync(researchPath, "utf8");
    writeFileSync(
      researchPath,
      injectArrayFixtures(
        researchOrig,
        "RESEARCH_PUBLICATIONS",
        `  {
    id: "pub-ctrl",
    slug: "pub-ctrl",
    title: "SENTINEL_RESEARCH_PUBLISHED_CTRL",
    abstract: "Public abstract",
    publicationStatus: "published",
    author: "Trevor Malone",
    publishedAt: "2026-12-01",
    relatedInitiativeIds: ["R-001"],
    bodyMarkdown: "Public body",
  },
  {
    id: "pub-draft",
    slug: "pub-draft",
    title: "SENTINEL_RESEARCH_DRAFT_SECRET",
    abstract: "Draft abstract",
    publicationStatus: "draft",
    author: "Trevor Malone",
    relatedInitiativeIds: ["R-001"],
    bodyMarkdown: "Draft body",
  },
  {
    id: "pub-arch",
    slug: "pub-arch",
    title: "SENTINEL_RESEARCH_ARCHIVED_SECRET",
    abstract: "Archived abstract",
    publicationStatus: "archived",
    author: "Trevor Malone",
    relatedInitiativeIds: ["R-001"],
    bodyMarkdown: "Archived body",
  }`,
        "SENTINEL_RESEARCH_PUBLISHED_CTRL"
      ),
      "utf8"
    );

    const articlesPath = path.join(tempDir, "src/content/articles.ts");
    const articlesOrig = readFileSync(articlesPath, "utf8");
    const articlesWithSentinels = injectArrayFixtures(
        articlesOrig,
        "ARTICLES",
        `  {
    id: "art-ctrl",
    slug: "art-ctrl",
    title: "SENTINEL_ARTICLE_PUBLISHED_CTRL",
    summary: "Public summary",
    author: "Trevor Malone",
    category: "Network Fundamentals",
    tags: ["test"],
    publicationStatus: "published",
    publishedAt: "2026-12-01",
    bodyMarkdown: "Public article body",
  },
  {
    id: "art-draft",
    slug: "art-draft",
    title: "SENTINEL_ARTICLE_DRAFT_SECRET",
    summary: "Draft summary",
    author: "Trevor Malone",
    category: "Network Fundamentals",
    tags: ["test"],
    publicationStatus: "draft",
    bodyMarkdown: "Draft article body",
  },
  {
    id: "art-arch",
    slug: "art-arch",
    title: "SENTINEL_ARTICLE_ARCHIVED_SECRET",
    summary: "Archived summary",
    author: "Trevor Malone",
    category: "Network Fundamentals",
    tags: ["test"],
    publicationStatus: "archived",
    bodyMarkdown: "Archived article body",
  }`,
        "SENTINEL_ARTICLE_PUBLISHED_CTRL"
      );
    writeFileSync(articlesPath, articlesWithSentinels, "utf8");

    const labPath = path.join(tempDir, "src/content/lab.ts");
    const labOrig = readFileSync(labPath, "utf8");
    writeFileSync(
      labPath,
      injectArrayFixtures(
        labOrig,
        "LAB_EXERCISES",
        `  {
    id: "lab-ctrl",
    slug: "lab-ctrl",
    title: "SENTINEL_LAB_PUBLISHED_CTRL",
    summary: "Public lab summary",
    category: "Network Fundamentals",
    difficulty: "Foundational",
    completionStatus: "completed",
    publicationStatus: "published",
    completedAt: "2026-12-01",
  },
  {
    id: "lab-draft",
    slug: "lab-draft",
    title: "SENTINEL_LAB_DRAFT_SECRET",
    summary: "Draft lab summary",
    category: "Network Fundamentals",
    difficulty: "Foundational",
    completionStatus: "in-progress",
    publicationStatus: "draft",
  },
  {
    id: "lab-arch",
    slug: "lab-arch",
    title: "SENTINEL_LAB_ARCHIVED_SECRET",
    summary: "Archived lab summary",
    category: "Network Fundamentals",
    difficulty: "Foundational",
    completionStatus: "completed",
    publicationStatus: "archived",
  }`,
        "SENTINEL_LAB_PUBLISHED_CTRL"
      ),
      "utf8"
    );

    execSync("npx vite build", { cwd: tempDir, stdio: "pipe" });

    const distDir = path.join(tempDir, "dist");
    const distFiles = readAllDistText(distDir);
    const combinedDist = distFiles.map((d) => d.content).join("\n");

    for (const positive of [
      "SENTINEL_RESEARCH_PUBLISHED_CTRL",
      "SENTINEL_ARTICLE_PUBLISHED_CTRL",
      "SENTINEL_LAB_PUBLISHED_CTRL",
    ]) {
      assert(combinedDist.includes(positive), `Expected published control ${positive} in dist/`);
    }

    for (const secret of [
      "SENTINEL_RESEARCH_DRAFT_SECRET",
      "SENTINEL_RESEARCH_ARCHIVED_SECRET",
      "SENTINEL_ARTICLE_DRAFT_SECRET",
      "SENTINEL_ARTICLE_ARCHIVED_SECRET",
      "SENTINEL_LAB_DRAFT_SECRET",
      "SENTINEL_LAB_ARCHIVED_SECRET",
    ]) {
      assert(!combinedDist.includes(secret), `Unpublished sentinel ${secret} leaked into dist/`);
    }

    // 2. Test publication status transition & stale generated content removal
    writeFileSync(
      articlesPath,
      articlesWithSentinels.replace(
        'title: "SENTINEL_ARTICLE_PUBLISHED_CTRL",\n    summary: "Public summary",\n    author: "Trevor Malone",\n    category: "Network Fundamentals",\n    tags: ["test"],\n    publicationStatus: "published"',
        'title: "SENTINEL_ARTICLE_PUBLISHED_CTRL",\n    summary: "Public summary",\n    author: "Trevor Malone",\n    category: "Network Fundamentals",\n    tags: ["test"],\n    publicationStatus: "archived"'
      ),
      "utf8"
    );

    execSync("npx vite build", { cwd: tempDir, stdio: "pipe" });
    const afterTransitionDist = readAllDistText(distDir)
      .map((d) => d.content)
      .join("\n");
    assert(
      !afterTransitionDist.includes("SENTINEL_ARTICLE_PUBLISHED_CTRL"),
      "Transitioned article remained in dist/ after rebuild (stale asset leak)"
    );

    console.log(
      "Bundle confidentiality check passed (3/3 published controls present, 6/6 draft/archived sentinels absent, transition cleanup verified)."
    );
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
}

main();
