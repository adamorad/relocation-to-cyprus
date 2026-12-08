// Generates responsive AVIF/WebP variants of the home hero (REA-469).
// Source: public/images/home/hero-neighborhood.webp (1774x887).
// Run: node --no-warnings scripts/gen-hero-images.mjs
// sharp is resolved through next (its optional dependency); not a direct dep.
import { createRequire } from "node:module";
import { join } from "node:path";

const root = process.cwd();
const req = createRequire(join(root, "node_modules/next/package.json"));
const sharp = req("sharp");
const dir = join(root, "public/images/home");
const src = join(dir, "hero-neighborhood.webp");

for (const w of [780, 1200, 1774]) {
	const base = sharp(src).resize({ width: w });
	await base.clone().webp({ quality: 68, effort: 6 }).toFile(join(dir, `hero-neighborhood-${w}.webp`));
	await base.clone().avif({ quality: 45, effort: 6 }).toFile(join(dir, `hero-neighborhood-${w}.avif`));
}
console.log("done");
