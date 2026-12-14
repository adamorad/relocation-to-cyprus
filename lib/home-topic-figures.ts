/**
 * Home "What are you looking for?" cards: per topic, the number of guides with
 * it as primary topic (the same count as /guides/, so each guide counts once)
 * and one headline figure. Figures reuse the /tools/ card figures
 * (TOOL_HEADLINES, each stated with its source on the tool page) or count a
 * directory's own entries, so nothing here is hand-kept. Server only.
 */

import { FARMERS_MARKETS } from "./farmers-markets";
import { type ToolHeadline, TOOL_HEADLINES } from "./index-blocks";
import { itemsForTopic } from "./topic-map";
import type { TopicSlug } from "./topics";

export type TopicFigure = ToolHeadline & { guides: number };

const fromTool = (href: string, label?: string): ToolHeadline => {
	const h = TOOL_HEADLINES[href];
	if (!h) throw new Error(`No tool headline for ${href}`);
	return label ? { figure: h.figure, label } : h;
};

const HEADLINE: Record<TopicSlug, ToolHeadline> = {
	health: fromTool("/tools/health-insurance-comparison/"),
	"getting-around": fromTool("/tools/drivers-licence-exchange/"),
	"home-and-bills": fromTool("/tools/rental-price-trends/"),
	"money-and-paperwork": fromTool(
		"/tools/tax-residency-tracker/",
		"A year to be tax resident, or 60 under the 60-day rule",
	),
	"food-and-shopping": {
		figure: `${FARMERS_MARKETS.length} markets`,
		label: "Farmers' markets by town and day",
	},
	"family-and-schools": fromTool("/tools/school-finder/"),
	"community-and-leisure": fromTool("/tools/events-calendar/"),
	"moving-here": fromTool("/tools/visa-pathway-finder/"),
};

export function topicFigure(slug: TopicSlug): TopicFigure {
	const guides = itemsForTopic(slug).guides.filter((g) => g.topic === slug);
	return { ...HEADLINE[slug], guides: guides.length };
}
