// IndexNow helpers: tell Bing (and so ChatGPT search) which pages changed.
// A page's fingerprint covers what a search engine reads (title, description,
// JSON-LD, the text and links inside <main>) and skips build noise such as
// chunk names, class names and the inline React payload.
import { createHash } from "node:crypto";

export const SITE_HOST = "realcy.app";
export const INDEXNOW_KEY = "aa37ab6a9ce394d27cebac2263043e83";

const pick = (html, re) => [...html.matchAll(re)].map((m) => m[1]);

export function pageFingerprint(html) {
	const title = pick(html, /<title[^>]*>([\s\S]*?)<\/title>/g);
	const description = pick(html, /<meta name="description" content="([^"]*)"/g);
	const jsonLd = pick(
		html,
		/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
	);
	const main = (html.match(/<main[\s\S]*?<\/main>/) || [""])[0]
		.replace(/<script[\s\S]*?<\/script>/g, "")
		.replace(/<style[\s\S]*?<\/style>/g, "")
		.replace(/\s(class|style|id)="[^"]*"/g, "");
	const links = pick(main, /\shref="([^"]*)"/g);
	const text = main
		.replace(/<[^>]+>/g, " ")
		.replace(/\s+/g, " ")
		.trim();
	return createHash("sha256")
		.update(JSON.stringify({ title, description, jsonLd, links, text }))
		.digest("hex")
		.slice(0, 16);
}

export function sitemapUrls(xml) {
	return pick(xml, /<loc>([^<]+)<\/loc>/g).map((u) => u.trim());
}

export function urlToFile(url) {
	const path = new URL(url).pathname.replace(/^\//, "");
	return `${path}index.html`;
}

/** URLs that are new, changed or removed since the previous manifest (all of them when there is none). */
export function changedUrls(prev, next) {
	const old = prev?.pages ?? {};
	const now = next.pages;
	if (!prev) return Object.keys(now).sort();
	const urls = new Set();
	for (const [url, hash] of Object.entries(now))
		if (old[url] !== hash) urls.add(url);
	for (const url of Object.keys(old)) if (!(url in now)) urls.add(url);
	return [...urls].sort();
}
