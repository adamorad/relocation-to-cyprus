"use client";

import { type ReactNode, useEffect, useRef } from "react";

/** Filter chip: one selected style site-wide, 44px tall, `aria-pressed`. */
export function Chip({
	selected = false,
	onClick,
	count,
	children,
}: {
	selected?: boolean;
	onClick?: () => void;
	/** Optional count shown after the label, e.g. "Tax (12)". */
	count?: number;
	children: ReactNode;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			aria-pressed={selected}
			className={`rc-chip inline-flex min-h-11 shrink-0 snap-start items-center whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-colors ${
				selected
					? "border-primary bg-primary text-white hover:bg-primary-hover"
					: "border-line bg-white text-ink hover:bg-sky"
			}`}
		>
			{children}
			{count !== undefined ? (
				<span
					className={`ml-1.5 font-medium ${selected ? "text-white" : "text-muted"}`}
				>
					({count})
				</span>
			) : null}
		</button>
	);
}

export type ChipOption<T extends string> = {
	value: T;
	label: ReactNode;
	count?: number;
};

/**
 * Single-select group of filter chips with a visible label. Pass `value` and
 * `onChange`; the group is a labelled `role="group"`.
 */
export function ChipGroup<T extends string>({
	label,
	options,
	value,
	onChange,
	hideLabel = false,
	scrollOnPhone = false,
}: {
	label: string;
	options: ChipOption<T>[];
	value: T;
	onChange: (value: T) => void;
	hideLabel?: boolean;
	/** Phones: one horizontally scrolling row with a soft fade edge; wraps from `sm` up. */
	scrollOnPhone?: boolean;
}) {
	const rowRef = useRef<HTMLDivElement>(null);
	useEffect(() => {
		if (!scrollOnPhone) return;
		const row = rowRef.current;
		const el = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
		if (!row || !el || row.scrollWidth <= row.clientWidth) return;
		// Scroll only the row (never the page) so the active chip is centred.
		row.scrollLeft = el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2;
	}, [value, scrollOnPhone]);
	return (
		<fieldset className="min-w-0">
			<legend
				className={
					hideLabel ? "sr-only" : "mb-2 text-sm font-semibold text-ink"
				}
			>
				{label}
			</legend>
			<div
				ref={rowRef}
				className={
					scrollOnPhone
						? "chip-scroll relative flex snap-x snap-proximity gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible"
						: "flex flex-wrap gap-2"
				}
			>
				{options.map((o) => (
					<Chip
						key={o.value}
						selected={o.value === value}
						onClick={() => onChange(o.value)}
						count={o.count}
					>
						{o.label}
					</Chip>
				))}
			</div>
		</fieldset>
	);
}
