import Link from "next/link";
import { guideBySlug } from "@/lib/guides";
import { guidesForSection, sectionsForGuide } from "@/lib/section-guide-map";
import { DIRECTORIES } from "@/lib/topic-map";

/** On a directory page: descriptive links to the matching guide(s). */
export function GuidesForSection({ section }: { section: string }) {
	const guides = guidesForSection(section)
		.map((s) => guideBySlug(s))
		.filter((g) => g !== undefined);
	if (guides.length === 0) return null;
	return (
		<p data-pagefind-ignore className="mb-6 text-sm text-muted">
			Read the guide{guides.length > 1 ? "s" : ""}:{" "}
			{guides.map((g, i) => (
				<span key={g.slug}>
					{i > 0 ? ", " : ""}
					<Link href={`/guides/${g.slug}/`} className="underline">
						{g.title}
					</Link>
				</span>
			))}
		</p>
	);
}

/** On a guide page: descriptive links back to the matching directory section(s). */
export function SectionsForGuide({ guide }: { guide: string }) {
	const sections = sectionsForGuide(guide)
		.map((s) => DIRECTORIES.find((d) => d.slug === s))
		.filter((d) => d !== undefined);
	if (sections.length === 0) return null;
	return (
		<p data-pagefind-ignore className="mt-12 text-sm text-muted">
			Find providers in our directory:{" "}
			{sections.map((d, i) => (
				<span key={d.slug}>
					{i > 0 ? ", " : ""}
					<Link href={`/sections/${d.slug}/`} className="underline">
						{d.name}
					</Link>
				</span>
			))}
		</p>
	);
}
