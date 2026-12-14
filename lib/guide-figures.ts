/**
 * Guide body helpers: pull the sentences that carry a key figure (a price, a
 * percentage or a time limit) out of a section's prose so the page can show
 * them as a "Key figures" block at the top of the section, and spot lists of
 * documents so they can render as a checklist.
 */

/** A number with thousands commas and decimals, never a sentence's full stop. */
const NUM = String.raw`\d(?:[\d,]*\d)?(?:\.\d+)?`;
const SCALE = String.raw`(?:\s?(?:million|billion|m|k)\b)?`;
const MONEY = String.raw`(?:€|EUR\s?)${NUM}${SCALE}`;
/** A money amount, a percentage, or a number of days, weeks, months or years. */
const FIGURE_RE = new RegExp(
	[
		// €8,500 to €13,000 / €1 to 1.50
		String.raw`${MONEY}(?:\s?(?:to|-|\u2013)\s?(?:€|EUR\s?)?${NUM}${SCALE})?`,
		// 4 to 5% / 3% to 4%
		String.raw`\b${NUM}%?\s?(?:to|-|\u2013)\s?${NUM}\s?%`,
		String.raw`\b${NUM}\s?%`,
		String.raw`\b\d+(?:\s?(?:to|-|\u2013)\s?\d+)?\s(?:working\s|calendar\s)?(?:days|weeks|months|years)\b`,
	].join("|"),
	"i",
);

/** Sentence openers that lean on the sentence before; such a sentence cannot stand alone. */
const LEANS_BACK =
	/^(It|Its|This|That|These|Those|They|Their|Them|He|She|His|Her|But|And|So|Also|However|Then|Otherwise|Instead|Even|Yet|Still|Here|There|Both|Either|Neither|Such|The same|In that case|If so)\b/;

export type KeyFigure = { figure: string; text: string };

/** Splits prose into sentences, never inside [link text](/path) or (brackets). */
export function splitSentences(text: string): string[] {
	const out: string[] = [];
	let depth = 0;
	let start = 0;
	for (let i = 0; i < text.length; i++) {
		const c = text[i];
		if (c === "(" || c === "[") depth++;
		else if ((c === ")" || c === "]") && depth > 0) depth--;
		else if (
			depth === 0 &&
			(c === "." || c === "!" || c === "?") &&
			/^\s+[A-Z"]/.test(text.slice(i + 1, i + 3))
		) {
			out.push(text.slice(start, i + 1).trim());
			start = i + 1;
		}
	}
	const tail = text.slice(start).trim();
	if (tail) out.push(tail);
	return out;
}

const wordCount = (t: string) => t.split(/\s+/).filter(Boolean).length;

function standsAlone(s: string): boolean {
	const n = wordCount(s);
	return (
		n >= 6 &&
		n <= 32 &&
		/[.!]$/.test(s) &&
		!LEANS_BACK.test(s) &&
		// Lists, links, inline numbered steps and markup stay in the prose.
		!/[:;=]|\]\(|\/(?:guides|tools|sections)\/|\d\)|\*\*|\?/.test(s)
	);
}

/**
 * Up to `max` stand-alone sentences that carry a figure, removed from the
 * prose. A sentence stays when the one after it leans back on it. Bullet and
 * numbered lines are never touched.
 */
export function pullKeyFigures(
	body: string,
	max = 3,
): { figures: KeyFigure[]; body: string } {
	const figures: KeyFigure[] = [];
	const lines = body.split("\n").map((line) => {
		if (figures.length >= max || /^\s*(?:[-*•]|\d+[.)])\s/.test(line)) {
			return line;
		}
		const sentences = splitSentences(line);
		const keep: string[] = [];
		sentences.forEach((s, k) => {
			const m = FIGURE_RE.exec(s);
			const next = sentences[k + 1];
			if (
				figures.length < max &&
				m &&
				standsAlone(s) &&
				!(next && LEANS_BACK.test(next))
			) {
				figures.push({ figure: m[0].trim(), text: s });
			} else {
				keep.push(s);
			}
		});
		return keep.join(" ");
	});
	if (figures.length === 0) return { figures, body };
	// Drop paragraphs emptied by the pull, keep single blank-line breaks.
	const cleaned = lines
		.join("\n")
		.replace(/\n{3,}/g, "\n\n")
		.trim();
	return { figures, body: cleaned };
}

/** A list introduced by this text is a list of documents or things to have ready. */
export function isDocumentLead(text: string): boolean {
	const last = splitSentences(text.trim()).pop() ?? "";
	return /\b(documents?|paperwork|papers|bring|checklist|you(?:'ll| will)? need|needs|required|requirements|evidence|proof|certificates?|copies|have ready|prepare)\b/i.test(
		last,
	);
}
