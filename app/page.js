import Link from "next/link";
import { FAQ } from "./components/faq";

export default function Home() {
	return (
		<div className="flex min-h-screen flex-col justify-between">
			<div className="bg-primary md:m-4 self-center md:rounded-xl p-4 md:p-16 max-w-3xl">
				<h1 className="text-2xl md:text-3xl font-bold  text-white text-center mb-6">
					{" "}
					Hier entsteht die BetterBahn Website
				</h1>

				<p className="text-white text-center mb-8">
					BetterBahn ist ein Open-Source-Projekt, das darauf abzielt, die
					Reiseerfahrung mit der Bahn zu verbessern. Der aktuelle Fokus liegt
					auf dem Split-Ticketing. In Zukunft sollen aber auch weitere
					Funktionen folgen.
				</p>

				<div className="flex flex-col sm:flex-row gap-4 justify-center *:flex *:items-center *:justify-center *:transition-colors *:duration-200 *:rounded-lg *:px-6 *:py-3 *:gap-2">
					{/* GitHub Link */}
					<a
						href="https://github.com/BetterBahnProject/betterbahn"
						target="_blank"
						rel="noopener noreferrer"
						className="bg-white text-gray-900 hover:bg-gray-300"
					>
						<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
							<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
						</svg>
						GitHub Repository
					</a>

					{/* YouTube Link */}
					<a
						href="https://www.youtube.com/watch?v=SxKtI8f5QTU&t=125s"
						target="_blank"
						rel="noopener noreferrer"
						className="bg-red-600 text-white hover:bg-red-700"
					>
						<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
							<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
						</svg>
						YouTube Video
					</a>
				</div>
				<h2
					id="faq"
					className="mt-10 text-center text-xl font-semibold mb-4 text-white"
				>
					FAQ's
				</h2>
				<div className="space-y-4 text-white">
					<FAQ question="Was ist BetterBahn?">
						<p>
							BetterBahn ist ein Open-Source-Projekt, das darauf abzielt, die
							Reiseerfahrung mit der Bahn zu verbessern. Der aktuelle Fokus
							liegt auf dem Split-Ticketing. In Zukunft sollen aber auch weitere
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
					</FAQ>
					<FAQ question="Wie kann ich BetterBahn benutzen?">
						<p>
							BetterBahn gibt es aktuell nur als Next.js App. Das bedeutet, dass
							du das Programm auf deinem Computer ausführen kannst und du über
							den Link in der Konsole die Oberfläche in einem Webbrowser öffnen
							kannst.
						</p>
						<p>
							Wir stellen auf GitHub außerdem ein Docker Image bereit. Beachte
							unbedingt die <em>Wichtige Hinweise für Self-Hoster</em> (siehe
							unten).
						</p>
					</FAQ>
					<FAQ question="Gibt es eine Website, auf der ich BetterBahn benutzen kann?">
						<p>
							Es gibt aktuell keine offizielle Website, auf der man die
							Split-Ticket Analyse benutzen kann. Die Gründe sind zum einen die
							Blockierung von Cloud-IPs durch die Bahn API und Rate-Limiting,
							und zum anderen rechtliche Bedenken.
						</p>
						<p>
							Diese Website, betterbahn.de, ist neben der GitHub Seite die
							einzige offizielle Website des BetterBahn Projekts.
						</p>
						<p>
							Andere Websites oder Apps mit ähnlichen Namen sind nicht offiziell
							bzw. nicht von dem BetterBahn Projekt verwaltet.
						</p>
					</FAQ>
					<FAQ question="Wichtige Hinweise für Self-Hoster">
						<p>
							Die Bahn benutzt Anti-Scrape Mechanismen der Akamai Cloud. Das
							führt dazu, dass Anfragen an die Bahn API von IPs, die zu Cloud
							Anbietern wie AWS, Hetzner etc. gehören, oft blockiert werden.
						</p>
						<p>
							Daher empfehlen wir ausdrücklich, BetterBahn auf dem lokalen Gerät
							zuhause bzw. einem Homeserver zu betreiben, damit Anfragen an die
							Bahn API von einer "residential IP" kommen.
						</p>
						<p>
							Wir raten außerdem davon ab, eine BetterBahn-Instanz für viele
							Menschen gleichzeitig zur Verfügung zu stellen, da die IP der
							Instanz durch Rate-Limits oder evtl. durch einen vollständigen
							Bann blockiert werden könnte.
						</p>
						<p>
							Weitere Informationen zu diesem Thema findest du in diesem Issue
							auf GitHub:{" "}
							<a
								className="text-blue-400 underline wrap-anywhere"
								href="https://github.com/BetterBahnProject/betterbahn/issues/57"
							>
								github.com/BetterBahnProject/betterbahn/issues/57
							</a>
						</p>
						<p>
							Außerdem bitten wir ausdrücklich darum, den Namen "BetterBahn"
							(alleingestellt) nicht für andere Projekte oder gehostete
							Instanzen zu verwenden, um Verwechslungen zu vermeiden.
						</p>
						<p>
							Es muss Nutzer*innen an dem Namen und der URL/Domain eindeutig
							erkennbar sein, wenn ein Dienst nicht vom BetterBahn Projekt
							selbst betrieben wird.
						</p>
						<p>
							Akzeptable Namen können zum Beispiel "BetterBahn Instanz Berlin"
							sein.
						</p>
					</FAQ>
				</div>
			</div>

			<footer className="py-6 px-4 text-center border-t border-gray-600 text-sm  flex gap-2 justify-center">
				<Link href="/impressum" className="underline">
					Impressum
				</Link>
				•
				<Link href="/datenschutz" className="underline">
					Datenschutz
				</Link>
				•<span>© 2025 BetterBahn</span>
			</footer>
		</div>
	);
}
