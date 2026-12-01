import Link from "next/link";

export const BackToHomeLink = () => (
	<Link href="/" className="btn btn-ghost mt-14">
		<svg
			viewBox="0 0 24 24"
			aria-hidden="true"
			className="size-5 fill-none stroke-current"
			strokeWidth="2.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d="M10 19 L3 12 L10 5 M3 12 H21" />
		</svg>
		Zurück zur Startseite
	</Link>
);
