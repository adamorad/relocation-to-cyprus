import type { Metadata } from "next";
import { DirectoryFeatured } from "@/components/templates/DirectoryFeatured";
import { DirectoryTemplate } from "@/components/templates/DirectoryTemplate";
import { MoreOnTopic } from "@/components/templates/MoreOnTopic";
import { Card, CardGrid, CardGridItem } from "@/components/ui/Card";
import { ListingContact } from "@/components/ui/ListingContact";
import { listingId } from "@/lib/food";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { TAX_LAW_FIRMS } from "@/lib/tax-law";
import { topicCrumb } from "@/lib/topic-map";

const SITE_URL = "https://realcy.app";
const title = "Tax Law & International Tax Planning in Cyprus";
const description =
	"Tax lawyers and firms in Cyprus handling tax law and international tax planning, with contact details confirmed by each firm.";

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/sections/tax-law/" },
	openGraph: {
		images: [DEFAULT_OG_IMAGE],
		title,
		description,
		url: `${SITE_URL}/sections/tax-law/`,
		type: "website",
	},
};

export default function TaxLawPage() {
	return (
		<DirectoryTemplate
			slug="tax-law"
			pagefindType="directory"
			header={{
				breadcrumbs: [
					{ label: "Home", href: "/" },
					topicCrumb("directory", "tax-law"),
					{ label: "Tax Law & International Tax Planning" },
				],
				eyebrow: "Professional Services",
				title,
				intro:
					"Tax lawyers and firms in Cyprus handling tax law and international tax planning. Contact the firm to check scope and fees.",
			}}
			notice={{
				tone: "legal",
				content:
					"This is a directory, not legal or tax advice. Always verify registration and fee structures directly with the firm.",
			}}
			related={<MoreOnTopic type="directory" slug="tax-law" cols={3} />}
		>
			<DirectoryFeatured />
			<h2 className="mt-8 text-2xl font-bold tracking-tight text-ink">
				{TAX_LAW_FIRMS.length} firm{TAX_LAW_FIRMS.length !== 1 ? "s" : ""}{" "}
				listed
			</h2>
			<CardGrid className="mt-5">
				{TAX_LAW_FIRMS.map((f) => (
					<CardGridItem key={f.name} id={listingId(f.name)}>
						<Card
							variant="text"
							title={f.name}
							meta={f.city}
							footer={
								<ListingContact
									address={f.address}
									phone={f.phone}
									email={f.email}
									website={f.website}
								/>
							}
						/>
					</CardGridItem>
				))}
			</CardGrid>
		</DirectoryTemplate>
	);
}
