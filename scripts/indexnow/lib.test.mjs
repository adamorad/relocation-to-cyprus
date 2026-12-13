import assert from "node:assert/strict";
import { test } from "node:test";
import {
	changedUrls,
	pageFingerprint,
	sitemapUrls,
	urlToFile,
} from "./lib.mjs";

const page = (main, extra = "") =>
	`<html><head><title>T</title><meta name="description" content="D"/>${extra}` +
	`<script src="/_next/static/chunks/abc.js" async=""></script></head>` +
	`<body><main id="main" class="x">${main}</main><script>self.__next_f.push([1,"zz"])</script></body></html>`;

test("fingerprint ignores build noise outside main", () => {
	const a = page("<h1>Hi</h1>");
	const b = a.replace("abc.js", "def.js").replace('"zz"', '"yy"');
	assert.equal(pageFingerprint(a), pageFingerprint(b));
});

test("fingerprint ignores class names inside main", () => {
	assert.equal(
		pageFingerprint(page('<p class="a">x</p>')),
		pageFingerprint(page('<p class="b c">x</p>')),
	);
});

test("fingerprint changes when text, title, description, links or JSON-LD change", () => {
	const base = pageFingerprint(page("<p>x</p>"));
	assert.notEqual(base, pageFingerprint(page("<p>y</p>")));
	assert.notEqual(
		base,
		pageFingerprint(page("<p>x</p>").replace("<title>T", "<title>U")),
	);
	assert.notEqual(
		base,
		pageFingerprint(page("<p>x</p>").replace('content="D"', 'content="E"')),
	);
	assert.notEqual(base, pageFingerprint(page('<p>x<a href="/a/"></a></p>')));
	assert.notEqual(
		base,
		pageFingerprint(
			page("<p>x</p>", '<script type="application/ld+json">{"a":1}</script>'),
		),
	);
});

test("sitemapUrls reads every loc", () => {
	const xml =
		"<urlset><url><loc>https://realcy.app/</loc></url><url><loc>https://realcy.app/a/</loc></url></urlset>";
	assert.deepEqual(sitemapUrls(xml), [
		"https://realcy.app/",
		"https://realcy.app/a/",
	]);
});

test("urlToFile maps trailing-slash URLs to index.html", () => {
	assert.equal(urlToFile("https://realcy.app/"), "index.html");
	assert.equal(
		urlToFile("https://realcy.app/guides/x/"),
		"guides/x/index.html",
	);
});

test("changedUrls lists new, changed and removed pages, not unchanged ones", () => {
	const old = {
		pages: {
			"https://realcy.app/a/": "1",
			"https://realcy.app/b/": "2",
			"https://realcy.app/gone/": "3",
		},
	};
	const now = {
		pages: {
			"https://realcy.app/a/": "1",
			"https://realcy.app/b/": "9",
			"https://realcy.app/new/": "4",
		},
	};
	assert.deepEqual(changedUrls(old, now), [
		"https://realcy.app/b/",
		"https://realcy.app/gone/",
		"https://realcy.app/new/",
	]);
});

test("changedUrls with no previous manifest submits every page", () => {
	const now = {
		pages: { "https://realcy.app/a/": "1", "https://realcy.app/b/": "2" },
	};
	assert.deepEqual(changedUrls(null, now), [
		"https://realcy.app/a/",
		"https://realcy.app/b/",
	]);
});
