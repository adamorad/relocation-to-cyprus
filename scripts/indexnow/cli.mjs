// Usage:
//   node scripts/indexnow/cli.mjs manifest              after the build: writes out/indexnow-manifest.json
//   node scripts/indexnow/cli.mjs fetch <sha> <file>     waits until realcy.app serves the manifest of <sha>
//   node scripts/indexnow/cli.mjs submit <old> <new> [--dry-run]
//                                                        posts the changed URLs to IndexNow (old may be missing)
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
	changedUrls,
	INDEXNOW_KEY,
	pageFingerprint,
	SITE_HOST,
	sitemapUrls,
	urlToFile,
} from "./lib.mjs";

const OUT = "out";
const MANIFEST = "indexnow-manifest.json";
const [cmd, ...args] = process.argv.slice(2);

function manifest() {
	const pages = {};
	for (const url of sitemapUrls(
		readFileSync(join(OUT, "sitemap.xml"), "utf8"),
	)) {
		const file = join(OUT, urlToFile(url));
		if (!existsSync(file))
			throw new Error(`sitemap URL has no built page: ${url}`);
		pages[url] = pageFingerprint(readFileSync(file, "utf8"));
	}
	const sha =
		process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA || null;
	writeFileSync(join(OUT, MANIFEST), JSON.stringify({ sha, pages }));
	console.log(`indexnow: fingerprinted ${Object.keys(pages).length} pages`);
}

async function fetchLive(sha, file) {
	const url = `https://${SITE_HOST}/${MANIFEST}`;
	for (let i = 0; i < 20; i++) {
		const res = await fetch(`${url}?sha=${sha}`, { cache: "no-store" }).catch(
			() => null,
		);
		const body = res?.ok ? await res.json().catch(() => null) : null;
		if (body?.sha === sha) {
			writeFileSync(file, JSON.stringify(body));
			console.log(`indexnow: live manifest matches ${sha.slice(0, 7)}`);
			return;
		}
		await new Promise((r) => setTimeout(r, 15000));
	}
	throw new Error(`live ${url} never showed commit ${sha}`);
}

async function submit(oldFile, newFile, dryRun) {
	const prev =
		oldFile && existsSync(oldFile)
			? JSON.parse(readFileSync(oldFile, "utf8"))
			: null;
	const next = JSON.parse(readFileSync(newFile, "utf8"));
	const urls = changedUrls(prev, next);
	console.log(
		`indexnow: ${urls.length} changed URL(s)${prev ? "" : " (no previous manifest, sending all)"}`,
	);
	for (const u of urls) console.log(`  ${u}`);
	if (!urls.length || dryRun) return;
	for (let i = 0; i < urls.length; i += 10000) {
		const res = await fetch("https://api.indexnow.org/indexnow", {
			method: "POST",
			headers: { "Content-Type": "application/json; charset=utf-8" },
			body: JSON.stringify({
				host: SITE_HOST,
				key: INDEXNOW_KEY,
				keyLocation: `https://${SITE_HOST}/${INDEXNOW_KEY}.txt`,
				urlList: urls.slice(i, i + 10000),
			}),
		});
		console.log(`indexnow: HTTP ${res.status}`);
		if (res.status !== 200 && res.status !== 202)
			throw new Error(`IndexNow refused: ${res.status} ${await res.text()}`);
	}
}

if (cmd === "manifest") manifest();
else if (cmd === "fetch") await fetchLive(args[0], args[1]);
else if (cmd === "submit")
	await submit(args[0], args[1], args.includes("--dry-run"));
else {
	console.error(
		"usage: cli.mjs manifest | fetch <sha> <file> | submit <old> <new> [--dry-run]",
	);
	process.exit(2);
}
