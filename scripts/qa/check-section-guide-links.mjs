#!/usr/bin/env node
// Section <-> guide link check, run against out/ (no network), the same way as
// check-incoming-links.mjs (called from check-links.mjs after a build).
// Fails when: a section page in out/ is missing from lib/section-guide-map.ts;
// a mapped section or guide slug has no page in out/; a mapped section does
// not link to its guide; or a guide does not link back to its section.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = join(ROOT, "out");
if (!existsSync(OUT)) {
	console.error("out/ not found. Run `pnpm build` first.");
	process.exit(2);
}

// Parse the map: plain object literal of string arrays.
const src = readFileSync(join(ROOT, "lib", "section-guide-map.ts"), "utf8");
const body = src.slice(src.indexOf("SECTION_GUIDES"));
const map = {};
for (const m of body.matchAll(/^\t"?([a-z0-9-]+)"?:\s*\[([^\]]*)\],?$/gm)) {
	map[m[1]] = [...m[2].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
}

const page = (url) => {
	const f = join(OUT, url, "index.html");
	return existsSync(f) ? readFileSync(f, "utf8") : null;
};
const REFRESH = /<meta\b[^>]*http-equiv\s*=\s*["']?refresh/i;
const links = (html, target) =>
	html.includes(`href="${target}"`) || html.includes(`href='${target}'`);

const errors = [];
const sectionDirs = (
	await import("node:fs")
).readdirSync(join(OUT, "sections"), { withFileTypes: true })
	.filter((d) => d.isDirectory() && existsSync(join(OUT, "sections", d.name, "index.html")))
	.map((d) => d.name);

for (const s of sectionDirs) {
	const html = page(`sections/${s}`);
	if (REFRESH.test(html ?? "")) continue;
	if (!(s in map)) errors.push(`section /sections/${s}/ is missing from the map`);
}
if (Object.keys(map).length === 0) errors.push("map is empty or unparsable");

for (const [s, guides] of Object.entries(map)) {
	const sHtml = page(`sections/${s}`);
	if (!sHtml) {
		errors.push(`mapped section "${s}" has no page in out/`);
		continue;
	}
	for (const g of guides) {
		const gHtml = page(`guides/${g}`);
		if (!gHtml || REFRESH.test(gHtml)) {
			errors.push(`mapped guide "${g}" (section "${s}") has no page in out/`);
			continue;
		}
		if (!links(sHtml, `/guides/${g}/`))
			errors.push(`/sections/${s}/ does not link to /guides/${g}/`);
		if (!links(gHtml, `/sections/${s}/`))
			errors.push(`/guides/${g}/ does not link back to /sections/${s}/`);
	}
}

const mapped = Object.values(map).filter((g) => g.length > 0).length;
console.log(
	`Section/guide links: ${Object.keys(map).length} sections in map, ${mapped} with a guide, ${Object.keys(map).length - mapped} none.`,
);
if (errors.length === 0) {
	console.log("All section/guide links present.");
	process.exit(0);
}
for (const e of errors) console.log(`  ${e}`);
process.exit(1);
