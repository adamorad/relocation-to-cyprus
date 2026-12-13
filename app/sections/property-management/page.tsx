import type { Metadata } from "next";
import Link from "next/link";
import { DirectoryTemplate } from "@/components/templates/DirectoryTemplate";
import { MoreOnTopic } from "@/components/templates/MoreOnTopic";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import {
	PROPERTY_MANAGEMENT_TIPS,
	PROPERTY_MANAGERS,
} from "@/lib/property-management";
import { topicCrumb } from "@/lib/topic-map";
import PropertyManagementClient from "./client";

const SITE_URL = "https://realcy.app";
const title = `Property and Apartment Management Cyprus: ${PROPERTY_MANAGERS.length} Companies`;
const description = `Looking for a property or apartment manager in Cyprus? ${PROPERTY_MANAGERS.length} management companies across Cyprus compared: what each offers and what to check before you sign.`;

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/sections/property-management/" },
	openGraph: {
		images: [DEFAULT_OG_IMAGE],
		title,
		description,
		url: `${SITE_URL}/sections/property-management/`,
		type: "website",
	},
};

export default function PropertyManagementPage() {
	const faqJsonLd = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: PROPERTY_MANAGEMENT_TIPS.map((t) => ({
			"@type": "Question",
			name: t.heading,
			acceptedAnswer: { "@type": "Answer", text: t.body },
		})),
	};

	return (
		<DirectoryTemplate
			slug="property-management"
			pagefindType="directory"
			header={{
				breadcrumbs: [
					{ label: "Home", href: "/" },
					topicCrumb("directory", "property-management"),
					{ label: "Property Management" },
				],
				eyebrow: "Property Management",
				title: "Property Management in Cyprus",
				intro: (
					<>
						Property management in Cyprus means a local company that finds
						tenants or guests, collects rent, handles repairs and looks after
						the property while you are abroad. This directory lists{" "}
						{PROPERTY_MANAGERS.length} companies in Limassol, Paphos and
						Larnaca. Short answer on cost: the companies that publish a fee all
						do holiday lets and quote 10% to 25% of booking income (BluCove 15%
						to 25%, STAY 10%, read on their own sites in December 2026). Almost
						none publish a long-term price, so ask for two written quotes. If a
						company also finds tenants, ask whether it is registered with the
						Council of Real Estate Agents (ktimatomesites.com). More in our{" "}
						<Link
							href="/guides/property-management-cyprus/"
							className="underline"
						>
							property management guide
						</Link>
						, the{" "}
						<Link
							href="/guides/airbnb-short-term-rental-cyprus/"
							className="underline"
						>
							short-term rental guide
						</Link>{" "}
						and{" "}
						<Link
							href="/guides/rental-income-tax-cyprus/"
							className="underline"
						>
							rental income tax
						</Link>
						.
					</>
				),
			}}
			info={[
				{
					heading: "What property managers in Cyprus usually do",
					body: "Tenant search, rent collection, maintenance and repairs, and regular property inspections. Services differ by company, so ask for the list in writing.",
				},
				...PROPERTY_MANAGEMENT_TIPS.map((t) => ({
					heading: t.heading,
					body: t.body,
				})),
			]}
			infoTitle="What to check before you engage"
			notice={{
				tone: "warning",
				title: "Verify any agent",
				content: (
					<>
						The Council of Real Estate Agents register is searchable at{" "}
						<a
							href="https://ktimatomesites.com/agents/"
							target="_blank"
							rel="noopener noreferrer"
							className="font-semibold underline"
						>
							ktimatomesites.com
						</a>
						. Always cross-check the company AND individual agent name before
						signing any management agreement.
					</>
				),
			}}
			related={
				<MoreOnTopic type="directory" slug="property-management" cols={3} />
			}
		>
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: SEO JSON-LD
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
			/>
			<PropertyManagementClient />
		</DirectoryTemplate>
	);
}
