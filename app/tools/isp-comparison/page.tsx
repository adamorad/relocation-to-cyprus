import type { Metadata } from "next";
import Link from "next/link";
import { MoreOnTopic } from "@/components/templates/MoreOnTopic";
import { ToolTemplate } from "@/components/templates/ToolTemplate";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { toolWebAppJsonLd } from "@/lib/tool-schema";
import { getTopicForTool, topicCrumb } from "@/lib/topic-map";
import IspComparisonClient from "./client";

const SITE_URL = "https://realcy.app";
const title = "Cablenet vs Cyta vs Epic vs Primetel: Cyprus Internet 2026";
const description =
	"Which internet or mobile provider for Limassol, Larnaca or elsewhere in Cyprus? Cyta, Epic, Primetel and Cablenet side by side: fibre or cable, and links to current plans.";

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/tools/isp-comparison/" },
	openGraph: {
		images: [DEFAULT_OG_IMAGE],
		title,
		description,
		url: `${SITE_URL}/tools/isp-comparison/`,
		type: "website",
	},
};

export default function IspComparisonPage() {
	return (
		<ToolTemplate
			pagefindType="tool"
			related={
				<MoreOnTopic
					type="tool"
					slug="isp-comparison"
					exclude={["/guides/utilities-setup-guide/"]}
					cols={3}
				/>
			}
			width="wide"
			header={{
				breadcrumbs: [
					{ label: "Home", href: "/" },
					topicCrumb("tool", "isp-comparison"),
					{ label: "ISP Comparison" },
				],
				eyebrow: getTopicForTool("isp-comparison").name,
				title: "Internet & Mobile Providers in Cyprus",
				intro: (
					<>
						Compare Cyprus home broadband and mobile carriers by technology.
						Prices vary by provider, contract and bundle; check each
						provider&apos;s page. Moving in? See{" "}
						<Link href="/guides/utilities-setup-guide/" className="underline">
							setting up utilities in Cyprus
						</Link>
						.
					</>
				),
			}}
			nextSteps={[
				{
					href: "/guides/best-internet-providers-cyprus/",
					label: "Best Internet Providers in Cyprus 2026",
				},
				{
					href: "/guides/best-mobile-providers-cyprus/",
					label: "Best Mobile Providers and SIM Plans in Cyprus 2026",
				},
				{
					href: "/guides/utilities-setup-guide/",
					label: "Setting Up Utilities in Cyprus",
				},
				{ href: "/guides/", label: "Explore Cyprus guides" },
				{ href: "/tools/", label: "All tools" },
			]}
			disclaimer="Plans and prices change frequently. Verify at provider websites before signing. Prices and speeds are not quoted here because they change often; our guides give prices read from each provider's own pages on 11 December 2026. Actual available speeds depend on your specific address and infrastructure type."
		>
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: SEO JSON-LD
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(toolWebAppJsonLd("isp-comparison")),
				}}
			/>
			<IspComparisonClient />
		</ToolTemplate>
	);
}
