export function Arrow({ size = 18 }: { size?: number }) {
	return (
		<svg
			aria-hidden="true"
			width={size}
			height={size}
			viewBox="0 0 16 16"
			className="rc-arrow shrink-0"
		>
			<path
				d="M3 8h9M8.5 4l4 4-4 4"
				stroke="currentColor"
				strokeWidth="2"
				fill="none"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}
