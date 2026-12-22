import fs from "node:fs";
import path from "node:path";

/**
 * Next.js 16 static export writes RSC segment files nested as
 *   out/<route>/__next.<segment>/__PAGE__.txt
 * while the client prefetch requests flat dot-separated paths:
 *   /<route>/__next.<segment>.__PAGE__.txt
 *
 * Copy each nested __next.*\/__PAGE__.txt (and deeper nested files) to its
 * flattened sibling name so static hosts (Vercel, Netlify, Nginx) never 404
 * on client-side prefetch.
 */
const outDir = path.resolve("out");

let copied = 0;

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;

    if (entry.name.startsWith("__next.")) {
      const pageFile = path.join(full, "__PAGE__.txt");
      if (fs.existsSync(pageFile)) {
        const flatTarget = path.join(dir, `${entry.name}.__PAGE__.txt`);
        fs.copyFileSync(pageFile, flatTarget);
        copied += 1;
      }
      continue;
    }

    walk(full);
  }
}

walk(outDir);
console.log(`fix-rsc-export: created ${copied} flattened RSC prefetch file(s).`);
