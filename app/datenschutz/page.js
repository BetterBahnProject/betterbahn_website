export const metadata = {
	title: "Datenschutzerklärung - BetterBahn",
	description:
		"Datenschutzerklärung und Informationen zur Datenverarbeitung bei BetterBahn",
};

export default function Datenschutz() {
	return (
		<div className="min-h-screen bg-background py-12 px-4">
			<div className="max-w-4xl mx-auto">
				{/* Header */}
				<div className="text-center mb-12">
					<h1 className="text-4xl font-bold text-foreground mb-4">
						Datenschutzerklärung
					</h1>
					<div className="w-24 h-1 bg-primary mx-auto rounded"></div>
				</div>

				{/* Content */}
				<div className="space-y-8">
					{/* Verantwortlicher */}
					<section>
						<h2 className="text-2xl font-semibold text-foreground mb-4 border-b-2 border-primary pb-2">
							1. Verantwortlicher
						</h2>
						<div className="text-foreground leading-relaxed space-y-3">
							<p>
								Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO)
								und anderer nationaler Datenschutzgesetze der Mitgliedsstaaten
								sowie sonstiger datenschutzrechtlicher Bestimmungen ist:
							</p>
							<div className="ml-4 space-y-1">
								<p className="font-medium">
									Softwareentwicklung Lukas Weihrauch
								</p>
								<p>inh. Lukas Weihrauch</p>
								<p>c/o Postflex ##9347</p>
								<p>Emsdettener Str. 10</p>
								<p>48268 Greven</p>
								<p>
									E-Mail:
									<a href="mailto:mail@lukasweihrauch.de" className="ml-1">
										mail@lukasweihrauch.de
									</a>
								</p>
							</div>
						</div>
					</section>

					{/* Allgemeine Hinweise */}
					<section>
						<h2 className="text-2xl font-semibold text-foreground mb-4 border-b-2 border-primary pb-2">
							2. Allgemeine Hinweise zur Datenverarbeitung
						</h2>
						<div className="text-foreground leading-relaxed space-y-4">
							<p>
								Der Schutz Ihrer persönlichen Daten ist uns ein besonderes
								Anliegen. Wir verarbeiten Ihre personenbezogenen Daten
								(nachfolgend "Daten") nur insoweit, als dies zur Bereitstellung
								einer funktionsfähigen Website sowie unserer Inhalte und
								Leistungen erforderlich ist.
							</p>
							<div className="bg-primary/10 rounded-lg p-4">
								<p className="font-medium text-foreground mb-2">
									Wichtiger Hinweis:
								</p>
								<p>
									Diese Website ist eine rein statische Website und sammelt
									keine personenbezogenen Daten von Besuchern, außer denen, die
									technisch notwendig durch den Hosting-Dienstleister (GitHub)
									erhoben werden. Es werden keine Cookies gesetzt und kein
									Tracking durchgeführt.
								</p>
							</div>
						</div>
					</section>

					{/* Hosting */}
					<section>
						<h2 className="text-2xl font-semibold text-foreground mb-4 border-b-2 border-primary pb-2">
							3. Hosting (GitHub Pages) und Logfiles
						</h2>
						<div className="text-foreground leading-relaxed space-y-4">
							<p>
								Unsere Website wird über GitHub Pages bereitgestellt. Bei jedem
								Aufruf einer Seite erhebt und speichert unser Hoster in
								sogenannten Logfiles Daten, die Ihr Browser automatisch
								übermittelt.
							</p>

							<div>
								<h3 className="font-semibold mb-2">Verarbeitete Daten:</h3>
								<ul className="list-disc ml-6 space-y-1">
									<li>IP-Adresse</li>
									<li>
										Adresse der vorher besuchten Website (Referer
										Anfrage-Header)
									</li>
									<li>Datum und Uhrzeit der Anfrage</li>
									<li>Zeitzonendifferenz zur Greenwich Mean Time</li>
									<li>Inhalt der Anforderung (konkrete Seite)</li>
									<li>HTTP-Statuscode</li>
									<li>Übertragene Datenmenge</li>
									<li>Informationen zu Browser und Betriebssystem</li>
								</ul>
							</div>

							<div>
								<h3 className="font-semibold mb-2">Zweck der Verarbeitung:</h3>
								<p>
									Diese Verarbeitung ist erforderlich, um unsere Website
									anzuzeigen, die Stabilität und Sicherheit des Systems zu
									gewährleisten und mögliche Sicherheitsvorfälle zu analysieren.
								</p>
							</div>

							<div>
								<h3 className="font-semibold mb-2">Rechtsgrundlage:</h3>
								<p>
									Dies entspricht unserem berechtigten Interesse im Sinne des
									Art. 6 Abs. 1 S. 1 lit. f DSGVO. Die Verarbeitung ist weder
									gesetzlich noch vertraglich vorgeschrieben. Die
									Funktionsfähigkeit der Website ist ohne die Verarbeitung nicht
									gewährleistet.
								</p>
							</div>

							<div>
								<h3 className="font-semibold mb-2">Empfänger:</h3>
								<p className="mb-2">
									Wir setzen für die Zurverfügungstellung unserer Website
									folgenden Hoster ein:
								</p>
								<div className="ml-4">
									<p>GitHub Inc.</p>
									<p>88 Colin P Kelly Jr St</p>
									<p>San Francisco, CA 94107</p>
									<p>United States</p>
								</div>
								<p className="mt-2">
									Dieser ist Empfänger der oben genannten Daten. Dies dient
									unserem berechtigten Interesse (Art. 6 Abs. 1 S. 1 lit. f
									DSGVO), selbst keinen Server in unseren Räumlichkeiten
									vorhalten zu müssen. Der Serverstandort ist USA (Drittland).
								</p>
							</div>

							<div>
								<h3 className="font-semibold mb-2">
									Datentransfer in die USA:
								</h3>
								<p>
									GitHub hat Compliance-Maßnahmen für internationale
									Datenübermittlungen umgesetzt. Diese basieren auf den
									EU-Standardvertragsklauseln (SCCs) und gelten für alle
									weltweiten Aktivitäten, bei denen GitHub personenbezogene
									Daten von natürlichen Personen in der EU verarbeitet. Weitere
									Informationen dazu finden Sie unter:
									<a
										href="https://docs.github.com/en/free-pro-team@latest/github/site-policy/github-data-protection-addendum#attachment-1–the-standard-contractual-clauses-processors"
										target="_blank"
										rel="noopener noreferrer"
										className="ml-1 break-all underline"
									>
										GitHub Data Protection Addendum
									</a>
								</p>
							</div>

							<div>
								<h3 className="font-semibold mb-2">
									Keine Auftragsverarbeitung:
								</h3>
								<p>
									Da es sich bei dieser Website um eine rein statische Präsenz
									handelt, keine personenbezogenen Daten an uns als Betreiber
									fließen und kein Tracking stattfindet, gehen wir von keiner
									Auftragsverarbeitung im Sinne der DSGVO aus (gemäß der Haltung
									des Bayerischen Landesamtes für Datenschutzaufsicht bei
									statischem Hosting).
								</p>
							</div>

							<div>
								<h3 className="font-semibold mb-2">
									Widerspruch und Löschung:
								</h3>
								<p>
									Sie haben das Recht, der Verarbeitung zu widersprechen. Ob der
									Widerspruch erfolgreich ist, ist im Rahmen einer
									Interessenabwägung zu ermitteln. Die Daten werden gelöscht,
									sobald der Zweck der Verarbeitung entfällt (in der Regel nach
									kurzer Zeit). Weitere Informationen zu Widerspruchs- und
									Beseitigungsmöglichkeiten gegenüber GitHub finden Sie unter:
									<a
										href="https://docs.github.com/en/free-pro-team@latest/github/site-policy/github-privacy-statement#github-pages"
										target="_blank"
										rel="noopener noreferrer"
										className="underline ml-1 break-all"
									>
										GitHub Privacy Statement
									</a>
								</p>
							</div>
						</div>
					</section>

					{/* Kontakt per E-Mail */}
					<section>
						<h2 className="text-2xl font-semibold text-foreground mb-4 border-b-2 border-primary pb-2">
							4. Kontaktmöglichkeit per E-Mail
						</h2>
						<div className="text-foreground leading-relaxed space-y-4">
							<p>
								Wenn Sie uns per E-Mail kontaktieren, werden die von Ihnen
								übermittelten Daten (E-Mail-Adresse, Name und Inhalt Ihrer
								Nachricht) zum Zweck der Bearbeitung Ihrer Anfrage gespeichert.
							</p>
							<div>
								<p>
									<span className="font-semibold">Rechtsgrundlage:</span> Die
									Verarbeitung beruht auf unserem berechtigten Interesse (Art. 6
									Abs. 1 lit. f DSGVO) zur Beantwortung Ihrer Anfragen oder auf
									Vertragsanbahnung (Art. 6 Abs. 1 lit. b DSGVO), falls Ihre
									Anfrage auf den Abschluss eines Vertrages abzielt.
								</p>
							</div>
							<div>
								<p>
									<span className="font-semibold">Speicherdauer:</span> Die
									Daten werden gelöscht, sobald sie für den Zweck ihrer Erhebung
									nicht mehr erforderlich sind.
								</p>
							</div>
						</div>
					</section>

					{/* Betroffenenrechte */}
					<section>
						<h2 className="text-2xl font-semibold text-foreground mb-4 border-b-2 border-primary pb-2">
							5. Betroffenenrechte
						</h2>
						<div className="text-foreground leading-relaxed space-y-4">
							<p>Als betroffene Person haben Sie das Recht auf:</p>
							<ul className="list-disc ml-6 space-y-2">
								<li>
									<span className="font-semibold">
										Auskunft (Art. 15 DSGVO)
									</span>{" "}
									über die zu Ihrer Person gespeicherten Daten.
								</li>
								<li>
									<span className="font-semibold">
										Berichtigung (Art. 16 DSGVO)
									</span>{" "}
									unrichtiger Daten.
								</li>
								<li>
									<span className="font-semibold">
										Löschung (Art. 17 DSGVO)
									</span>{" "}
									Ihrer bei uns gespeicherten Daten.
								</li>
								<li>
									<span className="font-semibold">
										Einschränkung der Verarbeitung (Art. 18 DSGVO)
									</span>
									, falls z.B. die Richtigkeit der Daten bestritten wird.
								</li>
								<li>
									<span className="font-semibold">
										Datenübertragbarkeit (Art. 20 DSGVO)
									</span>
									, d.h. das Recht, Ihre Daten in einem strukturierten, gängigen
									und maschinenlesbaren Format zu erhalten.
								</li>
								<li>
									<span className="font-semibold">
										Widerspruch (Art. 21 DSGVO)
									</span>{" "}
									gegen die Verarbeitung, soweit die Verarbeitung auf Art. 6
									Abs. 1 lit. f DSGVO (berechtigtes Interesse) beruht.
								</li>
							</ul>
							<div className="bg-primary/10 rounded-lg p-4 mt-4">
								<p>
									Sie haben zudem das Recht auf Beschwerde bei der zuständigen
									Aufsichtsbehörde (Art. 77 DSGVO). Die für uns zuständige
									Aufsichtsbehörde ist die Datenschutz-Aufsichtsbehörde des
									Landes Nordrhein-Westfalen.
								</p>
							</div>
						</div>
					</section>
				</div>

				{/* Back to Home Link */}
				<div className="mt-12 text-center">
					<a
						href="/"
						className="inline-flex items-center bg-primary text-white py-3 px-6 rounded-lg hover:bg-primary/90 transition-colors duration-200 font-medium"
					>
						<svg
							className="w-5 h-5 mr-2"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M10 19l-7-7m0 0l7-7m-7 7h18"
							/>
						</svg>
						Zurück zur Startseite
					</a>
				</div>
			</div>
		</div>
	);
}
