#!/usr/bin/env node
// Incoming internal link check. Crawls every HTML file in out/, counts the
// distinct pages that link to each guide, and fails if any guide has fewer
// than MIN_GUIDE_INCOMING (3) distinct incoming pages. Redirect stubs
// (meta refresh) are not guides. Self-links do not count. No network.
// Also writes qa-reports/incoming-links.json with the count for every page
// so orphans on other templates (listings, sections) can be tracked.
import {
	existsSync,
	mkdirSync,
	readdirSync,
	readFileSync,
	statSync,
	writeFileSync,
} from "node:fs";
import { dirname, join, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = join(ROOT, "out");
const MIN_GUIDE_INCOMING = 3;

if (!existsSync(OUT)) {
	console.error("out/ not found. Run `pnpm build` first.");
	process.exit(2);
}

function walk(dir, acc = []) {
	for (const name of readdirSync(dir)) {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) walk(p, acc);
		else if (p.endsWith(".html")) acc.push(p);
	}
	return acc;
}

function pageUrl(file) {
	let rel = `/${file.slice(OUT.length + 1).split("\\").join("/")}`;
	if (rel.endsWith("/index.html")) rel = rel.slice(0, -"index.html".length);
	return rel;
}

function normalise(raw, page) {
	let r = raw.trim().replace(/&amp;/g, "&");
	if (!r || r.startsWith("#")) return null;
	if (/^(mailto:|tel:|sms:|javascript:|data:|blob:)/i.test(r)) return null;
	if (/^(https?:)?\/\//i.test(r)) {
		const u = r.replace(/^https?:/i, "");
		if (!/^\/\/(www\.)?realcy\.app(\/|$)/i.test(u)) return null;
		r = u.replace(/^\/\/(www\.)?realcy\.app/i, "") || "/";
	}
	r = r.split("#")[0].split("?")[0];
	if (!r) return null;
	try {
		r = r.startsWith("/")
			? decodeURI(r)
			: decodeURI(posix.resolve(page.endsWith("/") ? page : posix.dirname(page), r));
	} catch {
		return null;
	}
	if (r.endsWith(".html")) return r;
	return r.endsWith("/") ? r : `${r}/`;
}

const A_HREF = /<a\b[^>]*?\shref\s*=\s*("([^"]*)"|'([^']*)')/gi;
const META_REFRESH = /<meta\b[^>]*http-equiv\s*=\s*["']?refresh/i;

const pages = new Map(); // url -> html
for (const f of walk(OUT)) pages.set(pageUrl(f), readFileSync(f, "utf8"));

const incoming = new Map(); // url -> Set(source pages)
for (const [page, html] of pages) {
	for (const m of html.matchAll(A_HREF)) {
		const t = normalise(m[2] ?? m[3] ?? "", page);
		if (!t || t === page) continue;
		if (!incoming.has(t)) incoming.set(t, new Set());
		incoming.get(t).add(page);
	}
}

const guides = [...pages.keys()]
	.filter(
		(u) =>
			/^\/guides\/[^/]+\/$/.test(u) && !META_REFRESH.test(pages.get(u) ?? ""),
	)
	.sort();

const report = {};
for (const [u] of pages) report[u] = incoming.get(u)?.size ?? 0;
mkdirSync(join(ROOT, "qa-reports"), { recursive: true });
writeFileSync(
	join(ROOT, "qa-reports", "incoming-links.json"),
	`${JSON.stringify(report, null, 2)}\n`,
);

const low = guides
	.map((u) => ({ url: u, n: incoming.get(u)?.size ?? 0 }))
	.filter((g) => g.n < MIN_GUIDE_INCOMING);

console.log(
	`Incoming links: ${guides.length} guides checked, minimum ${MIN_GUIDE_INCOMING} distinct linking pages.`,
);
if (low.length === 0) {
	console.log("All guides have enough incoming links.");
	process.exit(0);
}
console.log(`${low.length} guide(s) below the minimum:`);
for (const g of low) console.log(`  ${g.url}  ${g.n}`);
process.exit(1);
