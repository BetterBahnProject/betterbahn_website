import Link from "next/link";

export const BackToHomeLink = () => (
	<Link
		href="/"
		className="mt-12 mx-auto max-w-max flex gap-3 items-center bg-primary py-3 px-6 rounded-lg hover:bg-primary/90 transition-colors text-white"
	>
		<svg className="w-5 h-5" stroke="currentColor" viewBox="0 0 24 24">
			<path
				strokeLinecap="round"
				strokeWidth={2}
				d="M10 19l-7-7m0 0l7-7m-7 7h18"
			/>
		</svg>
		Zurück zur Startseite
	</Link>
);
