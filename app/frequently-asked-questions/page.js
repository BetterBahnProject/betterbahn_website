import Link from "next/link";

const Entry = ({ title, children }) => {
	const id = title.replace(/\s+/g, "-").replace(/\?/g, "").toLowerCase();

	return (
		<section className="space-y-4">
			<h2
				className="text-2xl font-semibold border-b-2 border-primary pb-2"
				id={id}
			>
				{title}
			</h2>
			<div className="space-y-3">{children}</div>
		</section>
	);
};

const FAQ = () => (
	<div className="py-12 px-4 flex flex-col items-center">
		<h1 className="text-4xl font-bold mb-4">FAQ</h1>
		<div className="w-24 mb-12 h-1 bg-primary rounded"></div>

		<div className="space-y-8">
			<Entry title="Was ist BetterBahn?">
				<p>
					BetterBahn ist ein Open-Source-Projekt, das darauf abzielt, die
					Reiseerfahrung mit der Bahn zu verbessern. Der aktuelle Fokus liegt
					auf dem Split-Ticketing. In Zukunft sollen aber auch weitere
					Funktionen folgen.
				</p>
				<p>
					Den Source Code findest du auf GitHub:{" "}
					<a
						className="text-blue-400 underline"
						href="https://github.com/BetterBahnProject"
					>
						github.com/BetterBahnProject
					</a>
				</p>
			</Entry>
			<Entry title="Wie kann ich BetterBahn benutzen?">
				<p>
					BetterBahn gibt es aktuell nur als Next.js App. Das bedeutet, dass du
					das Programm auf deinem Computer ausführen kannst und du über den Link
					in der Konsole die Oberfläche in einem Webbrowser öffnen kannst.
				</p>
				<p>
					Wir stellen auf GitHub außerdem ein Docker Image bereit. Beachte
					unbedingt die{" "}
					<a
						className="text-blue-400 underline"
						href="#hinweise-für-self-hoster"
					>
						Hinweise für Self-Hoster
					</a>
					.
				</p>
			</Entry>
			<Entry title="Gibt es eine Website, auf der ich BetterBahn benutzen kann?">
				<p>
					Es gibt aktuell keine offizielle Website, auf der man die Split-Ticket
					Analyse benutzen kann. Die Gründe sind zum einen die Blockierung von
					Cloud-IPs durch die Bahn API und Rate-Limiting, und zum anderen
					rechtliche Bedenken.
				</p>
				<p>
					Diese Website, betterbahn.de, ist neben der GitHub Seite die einzige
					offizielle Website des BetterBahn Projekts.
				</p>
				<p>
					Andere Websites oder Apps mit ähnlichen Namen sind nicht offiziell
					bzw. nicht von dem BetterBahn Projekt verwaltet.
				</p>
			</Entry>
			<Entry title="Hinweise für Self-Hoster">
				<p>
					Die Bahn benutzt Anti-Scrape Mechanismen der Akamai Cloud. Das führt
					dazu, dass Anfragen an die Bahn API von IPs, die zu Cloud Anbietern
					wie AWS, Hetzner etc. gehören, oft blockiert werden.
				</p>
				<p>
					Daher empfehlen wir ausdrücklich, BetterBahn auf dem lokalen Gerät
					zuhause bzw. einem Homeserver zu betreiben, damit Anfragen an die Bahn
					API von einer "residential IP" kommen.
				</p>
				<p>
					Außerdem raten wir davon ab, eine BetterBahn-Instanz für viele
					Menschen gleichzeitig zur Verfügung zu stellen, da die IP der Instanz
					durch Rate-Limits oder evtl. durch einen vollständigen Bann blockiert
					werden könnte.
				</p>
				<p>
					Weitere Informationen zu diesem Thema findest du in diesem Issue auf
					GitHub:{" "}
					<a
						className="text-blue-400 underline"
						href="https://github.com/BetterBahnProject/betterbahn/issues/57"
					>
						github.com/BetterBahnProject/betterbahn/issues/57
					</a>
				</p>
			</Entry>
		</div>

		<Link
			href="/"
			className="mt-12 flex gap-3 items-center bg-primary py-3 px-6 rounded-lg hover:bg-primary/90 transition-colors"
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
	</div>
);

export default FAQ;
