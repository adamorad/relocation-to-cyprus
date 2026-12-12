"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { ChipGroup } from "@/components/ui/Chip";
import { DataTable } from "@/components/ui/DataTable";

type BroadbandISP = {
	name: string;
	type: "fibre" | "cable";
	englishSupport: boolean;
	notes: string;
	website: string;
};

type MobileCarrier = {
	name: string;
	notes: string;
	website: string;
};

const BROADBAND: BroadbandISP[] = [
	{
		name: "Cyta",
		type: "fibre",
		englishSupport: true,
		notes:
			"State-owned incumbent. Sells fibre to the home from 200 Mbps to 2 Gbps, plus TV (Cytavision) and mobile. Has its own fibre availability checker. Cyta is a separate company from Epic.",
		website: "https://www.cyta.com.cy",
	},
	{
		name: "Epic",
		type: "fibre",
		englishSupport: true,
		notes:
			"Formerly MTN Cyprus, renamed Epic in 2019. Separate from Cyta. Sells fibre, mobile and TV, with bundle discounts if you take mobile as well.",
		website: "https://www.epic.com.cy",
	},
	{
		name: "Primetel",
		type: "fibre",
		englishSupport: true,
		notes:
			"Sells fibre to the home and gives a discount to its mobile customers. Check availability at your specific address before signing.",
		website: "https://www.primetel.com.cy",
	},
	{
		name: "Cablenet",
		type: "cable",
		englishSupport: true,
		notes:
			"Cable-based network (DOCSIS), so upload speeds are much lower than fibre. Also sells 5G mobile and TV. Has its own coverage checker.",
		website: "https://www.cablenet.com.cy",
	},
];

const MOBILE: MobileCarrier[] = [
	{
		name: "Cyta",
		notes:
			"Sells mobile alongside its home internet and TV. Cyta is not the same company as Epic (the former MTN Cyprus).",
		website: "https://www.cyta.com.cy",
	},
	{
		name: "Epic",
		notes:
			"Formerly MTN Cyprus, renamed Epic in 2019. Sells mobile plans and bundles them with fibre and TV.",
		website: "https://www.epic.com.cy",
	},
	{
		name: "Cablenet",
		notes: "Sells 5G mobile plans and TV as well as cable internet.",
		website: "https://www.cablenet.com.cy",
	},
	{
		name: "Primetel",
		notes: "Gives a discount on home internet to its mobile customers.",
		website: "https://www.primetel.com.cy",
	},
];

const TYPE_LABEL = {
	fibre: "Fibre (FTTH)",
	cable: "Cable",
};

export default function ISPComparisonPage() {
	const [tab, setTab] = useState<"broadband" | "mobile">("broadband");

	const providerLink = (name: string, website: string) => (
		<a
			href={website}
			target="_blank"
			rel="noopener noreferrer"
			className="font-bold text-ink hover:text-primary"
		>
			{name}
		</a>
	);

	return (
		<>
			<ChipGroup
				label="Show"
				hideLabel
				options={[
					{ value: "broadband", label: "Home broadband" },
					{ value: "mobile", label: "Mobile" },
				]}
				value={tab}
				onChange={setTab}
			/>

			{tab === "broadband" && (
				<>
					<h2 className="text-xl font-semibold text-ink">
						Home internet in Cyprus: fibre and cable providers compared
					</h2>
					<p className="text-sm leading-relaxed text-muted">
						Speeds, prices and contract terms change often and depend on bundles
						and promotions, so this page does not quote them. Use the links
						below to see current plans on each provider site.
					</p>
					<DataTable
						caption="Home broadband providers in Cyprus"
						hideCaption
						zebra
						columns={[
							{ header: "Provider" },
							{ header: "Type" },
							{ header: "Current plans and prices" },
							{ header: "English website" },
						]}
						rows={BROADBAND.map((isp) => [
							providerLink(isp.name, isp.website),
							<Badge key="t">{TYPE_LABEL[isp.type]}</Badge>,
							<a
								key="l"
								href={isp.website}
								target="_blank"
								rel="noopener noreferrer"
								className="text-primary hover:underline"
							>
								Check plans
							</a>,
							isp.englishSupport ? "Yes" : "No",
						])}
					/>

					<h2 className="text-xl font-semibold text-ink">
						Check availability at your address
					</h2>
					<p className="text-sm leading-relaxed text-muted">
						Fibre and cable coverage differs street by street. Confirm
						availability for your exact address on the provider site before
						signing.
					</p>
					<div className="space-y-4">
						{BROADBAND.map((isp) => (
							<div
								key={isp.name}
								className="rounded-card border border-line bg-white p-4"
							>
								<h2 className="mb-1 text-base font-semibold text-ink">
									{isp.name}
								</h2>
								<p className="text-sm leading-relaxed text-muted">
									{isp.notes}
								</p>
							</div>
						))}
					</div>
				</>
			)}

			{tab === "mobile" && (
				<>
					<DataTable
						caption="Mobile carriers in Cyprus"
						hideCaption
						zebra
						columns={[
							{ header: "Carrier" },
							{ header: "Current plans and prices" },
						]}
						rows={MOBILE.map((c) => [
							providerLink(c.name, c.website),
							<a
								key="l"
								href={c.website}
								target="_blank"
								rel="noopener noreferrer"
								className="text-primary hover:underline"
							>
								Check plans
							</a>,
						])}
					/>

					<div className="space-y-4">
						{MOBILE.map((carrier) => (
							<div
								key={carrier.name}
								className="rounded-card border border-line bg-white p-4"
							>
								<h2 className="mb-1 text-base font-semibold text-ink">
									{carrier.name}
								</h2>
								<p className="text-sm leading-relaxed text-muted">
									{carrier.notes}
								</p>
							</div>
						))}
					</div>
				</>
			)}
		</>
	);
}
