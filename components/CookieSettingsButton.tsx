"use client";

/** Footer "Cookie settings": reopens the consent bar (CookieConsentManager). */
export function CookieSettingsButton({ className }: { className?: string }) {
	return (
		<button
			type="button"
			onClick={() => window.dispatchEvent(new Event("realcy:cookies"))}
			className={className}
		>
			Cookie settings
		</button>
	);
}
