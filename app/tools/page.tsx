import type { Metadata } from "next";
import { AnswerList } from "@/components/home/AnswerList";
import { HubTemplate } from "@/components/templates/HubTemplate";
import { TopicIndexClient } from "@/components/templates/TopicIndexClient";
import { Callout } from "@/components/ui/Callout";
import { TOOL_HEADLINES, TOOLS_ANSWERS } from "@/lib/index-blocks";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { TOOLS } from "@/lib/tools-index";
import { primaryTopic, toolSlug } from "@/lib/topic-map";
import { topicImage } from "@/lib/topics";

const title = "Practical tools";
const description = `${TOOLS.length} free interactive tools for life in Cyprus: rent vs buy calculator, visa pathway finder, tax residency planner, social insurance calculator, banking fee comparison, and more.`;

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
			headerImage={topicImage("money-and-paperwork", 1067)}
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
			<AnswerList
				id={TOOLS_ANSWERS.id}
				heading={TOOLS_ANSWERS.heading}
				subtitle={TOOLS_ANSWERS.subtitle}
				rows={TOOLS_ANSWERS.items}
				className="mb-12 md:mb-14"
			/>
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
					};
				})}
			/>
		</HubTemplate>
	);
}
