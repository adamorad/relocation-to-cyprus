import type { Metadata } from "next";
import { HeaderFigures } from "@/components/templates/HeaderFigures";
import { HubTemplate } from "@/components/templates/HubTemplate";
import { TopicIndexClient } from "@/components/templates/TopicIndexClient";
import { Callout } from "@/components/ui/Callout";
import {
	HUB_START_LINKS,
	stepTag,
	TOOL_HEADLINES,
	TOOLS_ANSWERS,
} from "@/lib/index-blocks";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { TOOLS } from "@/lib/tools-index";
import { primaryTopic, toolSlug } from "@/lib/topic-map";

const title = "Practical tools";
const description = `${TOOLS.length} free tools for life in Cyprus: rent vs buy, visa pathway finder, tax residency planner, social insurance and bank fee comparisons.`;

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/tools/" },
	openGraph: {
		images: [DEFAULT_OG_IMAGE],
		title,
		description,
		url: "https://realcy.app/tools/",
		type: "website",
	},
};

export default function ToolsIndexPage() {
	return (
		<HubTemplate
			links={HUB_START_LINKS.tools}
			figures={
				<HeaderFigures
					title={TOOLS_ANSWERS.heading}
					layout="grid"
					figures={TOOLS_ANSWERS.items.map((a) => ({
						value: a.answer,
						label: a.question,
						href: a.href,
					}))}
					source={`Sources: ${[...new Set(TOOLS_ANSWERS.items.map((a) => a.source))].join("; ")}.`}
				/>
			}
			header={{
				breadcrumbs: [{ label: "Home", href: "/" }, { label: "Tools" }],
				eyebrow: `${TOOLS.length} tools`,
				title,
				intro:
					"Free calculators, planners and trackers for the most common questions about living in Cyprus.",
			}}
			after={
				<Callout tone="legal" title="Disclaimer">
					These tools provide general information only and are not legal, tax,
					or financial advice. Rates and rules change frequently: always verify
					with the Cyprus Tax Department, the Migration Department, and a local
					accountant before making decisions.
				</Callout>
			}
		>
			<TopicIndexClient
				path="/tools/"
				noun="tools"
				variant="icon"
				items={TOOLS.map((t) => {
					const h = TOOL_HEADLINES[t.href];
					return {
						href: t.href,
						title: t.title,
						description: t.description,
						topic: primaryTopic("tool", toolSlug(t.href)),
						figure:
							h && "figure" in h
								? { value: h.figure, label: h.label }
								: undefined,
						icon: h && "icon" in h ? h.icon : undefined,
						tag: stepTag(t.href),
					};
				})}
			/>
		</HubTemplate>
	);
}
