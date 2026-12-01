"use client";

import { useState } from "react";

const ProfiTip = ({ title, children, caveat }) => (
	<article className="max-w-[40rem]">
		<h3 className="text-[1.375rem] font-semibold leading-snug">{title}</h3>
		<div className="mt-3 space-y-3 text-paper/85">{children}</div>
		<p className="mt-5 border-l-[3px] border-signal-light pl-4 font-sign text-[1.0625rem] leading-snug text-paper">
			{caveat}
		</p>
	</article>
);

const TITLES = [
	"Deutschlandticket: bis zu 25 % zurück",
	"Zugbindung aufheben und später fahren",
];

const linkClass =
	"underline decoration-signal-light decoration-2 underline-offset-[0.2em] rounded-[3px] hover:bg-paper hover:text-ink hover:decoration-transparent";

export const ProfiMode = () => {
	const [on, setOn] = useState(false);
	const toggle = () => setOn((value) => !value);
	const fade = "transition-colors duration-500 ease-out";

	return (
		<section
			id="profi"
			aria-labelledby="profi-titel"
			className={`relative overflow-hidden ${fade} ${
				on ? "bg-ink text-paper" : "bg-paper-deep text-ink"
			}`}
		>
			<div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
				<div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
					<div className="max-w-[44ch]">
						<h2
							id="profi-titel"
							className="text-[clamp(2rem,4.5vw,2.875rem)] font-semibold leading-[1.1] tracking-[-0.01em]"
						>
							Profi-Modus
						</h2>
						<p
							className={`mt-4 ${fade} ${on ? "text-paper/85" : "text-ink-soft"}`}
						>
							Zwei Kniffe für alle, die ihre Fahrgastrechte gut kennen. Beide
							bewegen sich rechtlich in einer Grauzone – nutze sie nur, wenn du
							weißt, was du tust, und auf eigene Verantwortung.
						</p>
					</div>

					<button
						type="button"
						role="switch"
						aria-checked={on}
						aria-controls="profi-inhalt"
						onClick={toggle}
						className={`group inline-flex shrink-0 cursor-pointer items-center gap-4 self-start rounded-full border-[2.5px] py-2 pl-2 pr-5 font-sign text-[1.0625rem] font-semibold md:self-auto ${fade} ${
							on ? "border-paper" : "border-ink"
						}`}
					>
						<span
							className={`relative h-8 w-14 rounded-full border-[2.5px] ${fade} ${
								on ? "border-paper bg-signal" : "border-ink bg-paper"
							}`}
						>
							<span
								className={`absolute top-1/2 left-1 size-5 -translate-y-1/2 rounded-full transition-[translate,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
									on ? "translate-x-6 bg-paper" : "translate-x-0 bg-ink"
								}`}
							/>
						</span>
						<span>
							Profi-Modus{" "}
							<span className="inline-block w-7 text-left">
								{on ? "an" : "aus"}
							</span>
						</span>
					</button>
				</div>

				<div className="fold" data-open={!on} inert={on} aria-hidden={on}>
					<div>
						<ul className="grid gap-4 pt-12 md:grid-cols-2">
							{TITLES.map((title) => (
								<li
									key={title}
									className="flex items-center gap-3 rounded-xl border-[2.5px] border-dashed border-ink-faint px-5 py-4 font-sign text-[1.1875rem] font-semibold leading-snug text-ink-soft"
								>
									<svg
										viewBox="0 0 24 24"
										aria-hidden="true"
										className="size-5 shrink-0 fill-none stroke-current"
										strokeWidth="2.2"
										strokeLinecap="round"
										strokeLinejoin="round"
									>
										<rect x="5" y="10.5" width="14" height="10" rx="2" />
										<path d="M8 10.5 V7.5 a4 4 0 0 1 8 0 V10.5" />
									</svg>
									{title}
								</li>
							))}
						</ul>
					</div>
				</div>

				<div
					id="profi-inhalt"
					className="fold"
					data-open={on}
					inert={!on}
					aria-hidden={!on}
				>
					<div>
						<div className="pt-14">
							<p className="flex max-w-[52rem] gap-4 rounded-xl border-[2.5px] border-dashed border-paper/70 p-5 font-sign text-[1.0625rem] leading-snug">
								<svg
									viewBox="0 0 24 24"
									aria-hidden="true"
									className="mt-0.5 size-6 shrink-0 fill-none stroke-signal-light"
									strokeWidth="2.2"
									strokeLinecap="round"
									strokeLinejoin="round"
								>
									<path d="M12 3 L22 20 H2 Z" />
									<path d="M12 10 V14" />
									<path d="M12 17 V17.2" />
								</svg>
								<span>
									Keine Rechtsberatung. Diese Kniffe nutzen Regeln auf eine Art,
									die so wohl nicht gedacht war. Wie die Bahn im Einzelfall
									entscheidet, kann dir niemand garantieren.
								</span>
							</p>

							<div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-12">
								<ProfiTip
									title={TITLES[0]}
									caveat="Einreichen darfst du nur Fahrten, die du wirklich machen wolltest. Erfundene Fahrten sind kein Graubereich mehr, sondern Betrug."
								>
									<p>
										Auch mit dem D-Ticket hast du Fahrgastrechte: Kommst du
										wegen Verspätung oder Zugausfall mindestens 60 Minuten
										später an, gibt es 1,50 € pro Fall. Die Fälle sammelst du
										und reichst sie gemeinsam ein. Ausgezahlt wird ab 4 €,
										höchstens aber 25 % des Ticketpreises.
									</p>
									<p>
										Wer viel pendelt, kommt da schneller hin, als man denkt. Wie
										man das am geschicktesten angeht, wird{" "}
										<a
											href="https://www.reddit.com/r/deutschebahn/comments/1evid66/deutschlandticket_entsch%C3%A4digungen_beantragen/"
											target="_blank"
											rel="noopener noreferrer"
											className={linkClass}
										>
											in diesem Reddit-Thread
										</a>{" "}
										diskutiert.
									</p>
								</ProfiTip>

								<ProfiTip
									title={TITLES[1]}
									caveat="Kommt der Zug pünktlich, gilt die Zugbindung ganz normal und du fährst wie gebucht. Ob sie aufgehoben ist, siehst du im DB Navigator im Reiseplan."
								>
									<p>
										Sparpreise gelten nur für den gebuchten Zug. Ist aber
										absehbar, dass du dein Ziel mit mindestens 20 Minuten
										Verspätung erreichst, ist die Zugbindung aufgehoben: Du
										darfst einen anderen Zug nehmen, auch zu einem späteren
										Zeitpunkt.
									</p>
									<p>
										Mit{" "}
										<a
											href="https://bahnvorhersage.de/"
											target="_blank"
											rel="noopener noreferrer"
											className={linkClass}
										>
											bahnvorhersage.de
										</a>{" "}
										kannst du abschätzen, welche Verbindungen dafür gute
										Kandidaten sind. Buchst du gezielt so einen Zug, wird ein
										bisschen gepokert. ;)
									</p>
								</ProfiTip>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};
