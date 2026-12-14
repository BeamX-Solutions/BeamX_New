// Next.js 16 static export writes nested segment prefetch files as folders
// (out/a/b/__next.a/b/__PAGE__.txt), but the browser requests them with dots
// (out/a/b/__next.a.b.__PAGE__.txt), so every prefetch 404s on a static host.
// Copy each file to the dotted name the client asks for. Runs after `next build`.
import { readdirSync, statSync, copyFileSync, existsSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
let copied = 0;

const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      // dir is the route folder; full is the first folder of the segment path.
      const files = [];
      const collect = (d) => {
        for (const n of readdirSync(d)) {
          const f = join(d, n);
          statSync(f).isDirectory() ? collect(f) : files.push(f);
        }
      };
      collect(full);
      for (const f of files) {
        const dotted = join(dir, relative(dir, f).split(sep).join("."));
        if (!existsSync(dotted)) { copyFileSync(f, dotted); copied++; }
      }
    } else {
      walk(full);
    }
  }
};

if (existsSync(OUT)) walk(OUT);
console.log(`fix-export-segments: copied ${copied} segment file(s)`);
