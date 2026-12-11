import type { Metadata } from "next";
import { MoreOnTopic } from "@/components/templates/MoreOnTopic";
import { ToolTemplate } from "@/components/templates/ToolTemplate";
import { SourcesNote } from "@/components/ui/SourcesNote";
import { toolWebAppJsonLd } from "@/lib/tool-schema";
import { getTopicForTool, topicCrumb } from "@/lib/topic-map";
import TaxFilingCalendarClient from "./client";
import { DEFAULT_OG_IMAGE } from "@/lib/og";

const SITE_URL = "https://realcy.app";
const title = "Cyprus Annual Tax Filing Calendar";
const description =
	"All key Cyprus annual tax deadlines colour-coded by urgency, IR1, IR4, VIES, VAT, and employer submissions.";

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/tools/tax-filing-calendar/" },
	openGraph: {
		images: [DEFAULT_OG_IMAGE],
		title,
		description,
		url: `${SITE_URL}/tools/tax-filing-calendar/`,
		type: "website",
	},
};

export default function TaxFilingCalendarPage() {
	return (
		<ToolTemplate
			pagefindType="tool"
			related={
				<>
					<SourcesNote
						className="mb-12"
						lastChecked="2026-10-02"
						sources={[
							{
								label: "Tax Department: Individual income tax return",
								url: "https://www.gov.cy/mof-tax/en/documents/forologiki-dilosi-eisodimatos-atomoy/",
							},
						]}
					/>
					<MoreOnTopic
						type="tool"
						slug="tax-filing-calendar"
						exclude={["/guides/taxes-for-expats/", "/sections/accountants/"]}
						cols={2}
					/>
				</>
			}
			width="reading"
			header={{
				breadcrumbs: [
					{ label: "Home", href: "/" },
					topicCrumb("tool", "tax-filing-calendar"),
					{ label: "Tax Filing Calendar" },
				],
				eyebrow: getTopicForTool("tax-filing-calendar").name,
				title: "Cyprus Annual Tax Filing Calendar",
				intro:
					"All key Cyprus tax deadlines for the current year. The current month is highlighted and deadlines are marked by urgency.",
			}}
			nextSteps={[
				{
					href: "/guides/cyprus-tax-deadlines/",
					label: "Cyprus Tax Deadlines 2026 and 2027",
				},
				{
					href: "/guides/cyprus-tax-return-filing/",
					label: "Read: Cyprus Tax Return Filing Guide",
				},
				{
					href: "/guides/taxes-for-expats/",
					label: "Read: Taxes for Expats in Cyprus",
				},
				{ href: "/sections/accountants/", label: "Find a tax advisor" },
				{ href: "/tools/", label: "All tools" },
			]}
			disclaimer={
				"Deadlines change year to year and depend on your specific tax situation. Verify all deadlines with a Cyprus accountant. Per the Tax Department, from 1 January 2026 a late personal return carries a fine of €150 (€300 if you still do not file after a notice), and late payment carries a 5% charge, plus another 5% after two months, and default interest (3.50% a year in 2026); the fine does not apply if you file by a later deadline the Tax Commissioner announces. Check the Tax Department's page on penalties for your case. Dates shown apply to electronic submissions where applicable; paper deadlines may differ."
			}
		>
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: SEO JSON-LD
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(toolWebAppJsonLd("tax-filing-calendar")),
				}}
			/>
			<TaxFilingCalendarClient />
		</ToolTemplate>
	);
}
