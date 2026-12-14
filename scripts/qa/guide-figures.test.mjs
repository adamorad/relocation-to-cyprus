import assert from "node:assert/strict";
import { test } from "node:test";
import { isDocumentLead, pullKeyFigures } from "../../lib/guide-figures.ts";

test("pulls a stand-alone figure sentence out of the prose", () => {
	const body =
		"Filing is done online through TFA. The late filing fine is EUR 150 from 2026 onwards. Keep your receipts for six years in a safe place.";
	const r = pullKeyFigures(body);
	assert.deepEqual(
		r.figures.map((f) => f.figure),
		["EUR 150"],
	);
	assert.equal(
		r.figures[0].text,
		"The late filing fine is EUR 150 from 2026 onwards.",
	);
	assert.ok(!r.body.includes("EUR 150"));
	assert.ok(r.body.startsWith("Filing is done online"));
});

test("keeps a figure sentence the next sentence leans on", () => {
	const body =
		"Late payment adds 5% to the tax due. This rises after two months.";
	assert.equal(pullKeyFigures(body).figures.length, 0);
});

test("never touches list lines, links or colon lists", () => {
	const body =
		"- Pay 10% deposit on signing.\nSee /guides/cyprus-tax-deadlines/ for 30 days notice rules.\nFees: 5% agent, 1% lawyer, 2% stamp, and 3% VAT.";
	const r = pullKeyFigures(body);
	assert.equal(r.figures.length, 0);
	assert.equal(r.body, body);
});

test("stops at the cap and leaves blank-line structure tidy", () => {
	const body =
		"Rent deposits are usually 2 months of rent in Limassol today.\n\nAgents charge 5% plus VAT on most sales here.\n\nStamp duty is 0.15% above EUR 5,000 for every contract.\n\nTransfer fees are 3% to 8% before the discount applies to buyers.";
	const r = pullKeyFigures(body, 3);
	assert.equal(r.figures.length, 3);
	assert.ok(r.body.includes("Transfer fees"));
	assert.ok(!/\n{3,}/.test(r.body));
});

test("spots document list leads", () => {
	assert.ok(
		isDocumentLead("Book an appointment first. Bring these documents:"),
	);
	assert.ok(isDocumentLead("You will need:"));
	assert.ok(!isDocumentLead("The main beaches are:"));
});

test("keeps the whole range as the figure", () => {
	const fig = (s) => pullKeyFigures(s).figures[0]?.figure;
	assert.equal(
		fig("Accounting fees for such a company run €3,000 to €8,000 per year."),
		"€3,000 to €8,000",
	);
	assert.equal(
		fig("Mortgage rates for buyers now sit at roughly 4 to 5% variable."),
		"4 to 5%",
	);
	assert.equal(
		fig("A resale costs roughly 3% to 4% of the price in total fees."),
		"3% to 4%",
	);
	assert.equal(
		fig("The RPF review typically takes 6 to 10 weeks in practice."),
		"6 to 10 weeks",
	);
});

test("a figure at the end of a sentence leaves the full stop behind", () => {
	const fig = (s) => pullKeyFigures(s).figures[0]?.figure;
	assert.equal(
		fig("Failing to register makes you liable to a fine of up to €2,500."),
		"€2,500",
	);
	assert.equal(
		fig("The standard VAT rate on new homes in Cyprus is 19%."),
		"19%",
	);
	assert.equal(
		fig("A Cyprus coffee in a village cafe costs €1 to €1.50."),
		"€1 to €1.50",
	);
});
