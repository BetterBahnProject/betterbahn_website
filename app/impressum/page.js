export const metadata = {
	title: "Impressum - BetterBahn",
	description: "Impressum und rechtliche Angaben für BetterBahn",
};

export default function Impressum() {
	return (
		<div className="min-h-screen flex items-center bg-background py-12 px-4">
			<div className="max-w-4xl mx-auto">
				{/* Header */}
				<div className="text-center mb-12">
					<h1 className="text-4xl font-bold text-foreground mb-4">Impressum</h1>
					<div className="w-24 h-1 bg-primary mx-auto rounded"></div>
				</div>

				{/* Content */}
				<div className="space-y-8">
					{/* Legal Information */}
					<section>
						<h2 className="text-2xl font-semibold text-foreground mb-4 border-b-2 border-primary pb-2">
							Angaben gemäß § 5 TMG
						</h2>
						<div className="text-foreground leading-relaxed space-y-2">
							<p className="font-medium text-lg">
								Softwareentwicklung Lukas Weihrauch
							</p>
							<p>inh. Lukas Weihrauch</p>
							<p>c/o Postflex ##9347</p>
							<p>Emsdettener Str. 10</p>
							<p>48268 Greven</p>
							<p>Keine Pakete oder Päckchen - Annahme wird verweigert!</p>
						</div>
					</section>

					{/* Contact Information */}
					<section>
						<h2 className="text-2xl font-semibold text-foreground mb-4 border-b-2 border-primary pb-2">
							Kontakt
						</h2>
						<div className="text-foreground leading-relaxed space-y-3">
							<div className="flex items-center">
								<div className="w-6 h-6 mr-3 flex-shrink-0">
									<svg
										className="w-6 h-6 "
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
										/>
									</svg>
								</div>
								<div>
									<p className="font-medium">E-Mail:</p>
									<a href="mailto:mail@lukasweihrauch.de">
										mail@lukasweihrauch.de
									</a>
								</div>
							</div>
							<div className="flex items-center">
								<div className="w-6 h-6 mr-3 flex-shrink-0">
									<svg
										className="w-6 h-6 "
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
										/>
									</svg>
								</div>
								<div>
									<p className="font-medium">Telefon:</p>
									<a href="tel:+4915207511013">01520 7511013</a>
								</div>
							</div>
						</div>
					</section>

					{/* Additional Info */}
					<section className="bg-primary/10 rounded-lg p-6">
						<h3 className="text-lg font-semibold text-foreground mb-3">
							Hinweis zu BetterBahn
						</h3>
						<p className="text-foreground/80 leading-relaxed">
							BetterBahn ist ein Open-Source-Projekt zur Verbesserung der
							Bahnreise-Erfahrung. Das Projekt wird ehrenamtlich entwickelt und
							ist nicht mit der Deutschen Bahn AG oder anderen Bahnunternehmen
							verbunden.
						</p>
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
