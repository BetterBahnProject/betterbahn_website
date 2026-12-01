import Link from "next/link";
import { FAQ } from "./components/faq";
import { HeroTrain } from "./components/HeroTrain";
import { ProfiMode } from "./components/ProfiMode";
import { REPO_URL, projects, tips, videos } from "./content";

const Container = ({ className = "", children }) => (
	<div className={`mx-auto max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
);

const SectionHeading = ({ id, title, children }) => (
	<div className="max-w-[48rem]">
		<h2
			id={id}
			className="text-[clamp(2rem,4.5vw,2.875rem)] font-semibold leading-[1.1] tracking-[-0.01em]"
		>
			{title}
		</h2>
		{children && <p className="mt-4 max-w-[52ch] text-ink-soft">{children}</p>}
	</div>
);

const GitHubIcon = ({ className = "size-5" }) => (
	<svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
		<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
	</svg>
);

const PlayIcon = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
		<path d="M7 4.5 L20 12 L7 19.5 Z" />
	</svg>
);

const ExternalIcon = ({ className = "size-4" }) => (
	<svg
		viewBox="0 0 24 24"
		aria-hidden="true"
		className={`${className} fill-none stroke-current`}
		strokeWidth="2.5"
		strokeLinecap="round"
		strokeLinejoin="round"
	>
		<path d="M7 17 L17 7 M9 7 H17 V15" />
	</svg>
);

const Logo = () => (
	<svg viewBox="0 0 32 32" aria-hidden="true" className="size-8">
		<rect x="4" y="3" width="24" height="24" rx="7" className="fill-paper stroke-ink" strokeWidth="2.5" />
		<path d="M8.5 8.5 H23.5 V14 H8.5 Z" className="fill-ink" />
		<rect x="4" y="18" width="24" height="3" className="fill-signal" />
		<path d="M10 27 L7.5 30.5 M22 27 L24.5 30.5" className="stroke-ink" strokeWidth="2.5" strokeLinecap="round" />
	</svg>
);

const NAV = [
	{ href: "#story", label: "Story" },
	{ href: "#tipps", label: "Tipps" },
	{ href: "#profi", label: "Profi-Modus" },
	{ href: "#projekte", label: "Projekte" },
];

const Header = () => (
	<header>
		<Container className="flex items-center justify-between gap-6 py-5">
			<Link href="/" className="flex items-center gap-2.5 rounded-lg font-sign text-[1.25rem] font-semibold">
				<Logo />
				BetterBahn
			</Link>
			<nav aria-label="Seitenbereiche" className="flex items-center gap-1 font-sign text-[1.0625rem] font-medium">
				{NAV.map(({ href, label }) => (
					<a
						key={href}
						href={href}
						className="hidden rounded-md px-3 py-1.5 hover:bg-ink hover:text-paper md:block"
					>
						{label}
					</a>
				))}
				<a
					href={REPO_URL}
					target="_blank"
					rel="noopener noreferrer"
					className="ml-2 flex items-center gap-2 rounded-md px-3 py-1.5 hover:bg-ink hover:text-paper"
				>
					<GitHubIcon className="size-[18px]" />
					GitHub
				</a>
			</nav>
		</Container>
	</header>
);

const Hero = () => (
	<section aria-labelledby="hallo" className="overflow-hidden pt-10 md:pt-16">
		<Container>
			<div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-end lg:gap-16">
				<div>
					<h1
						id="hallo"
						className="text-[clamp(3rem,8.5vw,6rem)] font-semibold leading-[0.98] tracking-[-0.025em]"
					>
						Hallo Bahnfreund!
					</h1>
					<p className="mt-7 max-w-[38ch] text-[1.25rem] leading-relaxed text-ink-soft md:text-[1.375rem]">
						Schön, dass du eingestiegen bist. BetterBahn ist ein Open-Source-Tool,
						das per Split-Ticketing günstigere Bahntickets findet. Hier gibt es
						die ganze Geschichte dazu, den Code und ein paar Tipps, mit denen du
						auch ohne Tool günstiger und entspannter fährst.
					</p>
					<div className="mt-9 flex flex-wrap gap-3">
						<a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
							<GitHubIcon />
							Code auf GitHub
						</a>
						<a href="#story" className="btn btn-ghost">
							<PlayIcon />
							Videos ansehen
						</a>
					</div>
				</div>

				<div className="relative mr-2.5 mb-2.5">
					<div
						aria-hidden="true"
						className="dither absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl"
					/>
					<aside
						aria-label="Projektstatus"
						className="relative rounded-2xl border-[2.5px] border-ink bg-paper p-6"
					>
						<div className="flex items-center justify-between font-sign text-[1.0625rem] font-semibold">
							<span>BetterBahn</span>
							<span className="flex gap-[5px]" aria-hidden="true">
								<span className="h-4 w-[5px] rounded-sm bg-signal" />
								<span className="h-4 w-[5px] rounded-sm bg-signal" />
							</span>
						</div>
						<p className="mt-3 font-sign text-[2.25rem] font-semibold leading-none tracking-[-0.01em]">
							Betriebspause
						</p>
						<p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-soft">
							Die Entwicklung von BetterBahn ruht bis auf Weiteres. Diese Seite
							bleibt als kleines Archiv: mit dem Code, der ganzen Story in Videos
							und allem, was wir übers günstige Bahnfahren gelernt haben.
						</p>
					</aside>
				</div>
			</div>

			<HeroTrain />
		</Container>
	</section>
);

const Story = () => (
	<section aria-labelledby="story" className="py-20 md:py-28">
		<Container>
			<SectionHeading id="story" title="Die Story in sechs Halten">
				Vom ersten Video über die App und die Beta bis zur Frage, ob es vorbei ist. Alle
				Videos laufen auf YouTube, zwei davon sind nur über diese Seite zu finden.
			</SectionHeading>

			<ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-x-10 md:gap-y-16">
				{videos.map((video, i) => {
					const isLast = i === videos.length - 1;
					const nextIsUpcoming = !isLast && !videos[i + 1].url;
					// Am Zeilenende (drei Spalten) endet das Gleis, statt ins Leere zu laufen.
					const endsRow = (i + 1) % 3 === 0;
					return (
						<li key={video.title} className="relative flex flex-col items-start pl-11 md:pl-0 md:pt-12">
							{!isLast && (
								<span
									aria-hidden="true"
									className={`absolute left-[9px] top-6 -bottom-12 w-[3px] md:left-6 md:-right-10 md:bottom-auto md:top-[9px] md:h-[3px] md:w-auto ${
										nextIsUpcoming ? "track-dashed" : "bg-ink"
									} ${endsRow ? "md:hidden" : ""}`}
								/>
							)}
							<span
								aria-hidden="true"
								className={`absolute left-0 top-0 size-[21px] rounded-full border-[3px] border-ink ${
									video.url ? "bg-ink" : "bg-paper"
								}`}
							/>
							<p className="font-sign text-[1.0625rem] font-medium text-ink-soft">
								Teil {i + 1}{video.date && `, ${video.date}`}
							</p>
							<h3 className="mt-2 text-[1.375rem] font-semibold leading-snug">
								{video.title}
							</h3>
							<p className="mb-6 mt-3 text-[1.0625rem] text-ink-soft">{video.text}</p>
							{video.url ? (
								<a
									href={video.url}
									target="_blank"
									rel="noopener noreferrer"
									className="group btn btn-ghost md:mt-auto"
								>
									<PlayIcon />
									Auf YouTube ansehen
									{video.duration && (
										<span className="font-medium text-ink-soft group-hover:text-paper">
											{video.duration}
										</span>
									)}
								</a>
							) : (
								<p className="inline-flex rounded-[10px] md:mt-auto border-[2.5px] border-dashed border-ink-faint px-5 py-3 font-sign text-[1.0625rem] font-semibold leading-none text-ink-soft">
									Erscheint in Kürze
								</p>
							)}
						</li>
					);
				})}
			</ol>
		</Container>
	</section>
);

const Code = () => (
	<section aria-labelledby="code" className="pb-24 md:pb-32">
		<Container className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
			<div>
				<SectionHeading id="code" title="Der Code bleibt offen">
					BetterBahn ist Open Source. Auf GitHub findest du den kompletten Code
					und ein Docker-Image, um BetterBahn auf deinem eigenen Rechner oder
					Homeserver laufen zu lassen.
				</SectionHeading>
				<a
					href={REPO_URL}
					target="_blank"
					rel="noopener noreferrer"
					className="btn btn-primary mt-8"
				>
					<GitHubIcon />
					BetterBahn auf GitHub
				</a>
			</div>

			<div id="faq" className="border-t-2 border-ink lg:mt-2">
				<FAQ question="Warum gibt es keine Web-Version?">
					<p>
						Die Bahn blockiert Anfragen von Cloud-Servern und begrenzt, wie viele
						Anfragen eine IP-Adresse stellen darf. Dazu kommen rechtliche
						Bedenken. Deshalb gibt es BetterBahn nur zum Selbst-Hosten.
					</p>
					<p>
						Diese Website und das GitHub-Repository sind die einzigen offiziellen
						Seiten des Projekts. Websites oder Apps mit ähnlichem Namen gehören
						nicht dazu.
					</p>
				</FAQ>
				<FAQ question="Hinweise fürs Self-Hosting">
					<p>
						Die Bahn nutzt Anti-Scraping-Schutz von Akamai. Anfragen von IPs, die
						zu Cloud-Anbietern wie AWS oder Hetzner gehören, werden deshalb oft
						blockiert. Lass BetterBahn am besten auf deinem eigenen Gerät oder
						einem Homeserver laufen, damit die Anfragen von einer privaten
						Internetleitung kommen.
					</p>
					<p>
						Stell deine Instanz außerdem nicht vielen Menschen gleichzeitig zur
						Verfügung: Rate-Limits oder eine komplette Sperre der IP sind sonst
						wahrscheinlich. Mehr dazu steht{" "}
						<a
							className="link text-ink"
							href="https://github.com/BetterBahn/betterbahn/issues/57"
							target="_blank"
							rel="noopener noreferrer"
						>
							in Issue #57 auf GitHub
						</a>
						.
					</p>
				</FAQ>
			</div>
		</Container>
	</section>
);

const Tips = () => (
	<section aria-labelledby="tipps" className="pb-24 md:pb-32">
		<Container>
			<SectionHeading id="tipps" title="Tipps fürs Bahnfahren">
				Was wir beim Bauen von BetterBahn über Ticketpreise gelernt haben –
				und ein paar Kniffe für mehr Platz im Zug.
			</SectionHeading>

			<ul className="mt-16 grid gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
				{tips.map(({ id, title, text }) => (
					<li key={id} className="border-t-[2.5px] border-ink pt-5">
						<h3 className="text-[1.3125rem] font-semibold leading-snug">{title}</h3>
						<p className="mt-2 text-[1.0625rem] text-ink-soft">{text}</p>
					</li>
				))}
			</ul>
		</Container>
	</section>
);

const Projects = () => (
	<section aria-labelledby="projekte" className="py-24 md:py-32">
		<Container>
			<SectionHeading id="projekte" title="Anschluss an andere Projekte">
				Nicht von uns, aber sehr empfehlenswert: Tools und Bibliotheken rund
				ums Bahnfahren.
			</SectionHeading>

			<ul className="mt-14 border-t-[2.5px] border-ink">
				{projects.map((project) => (
					<li key={project.href} className="border-b-2 border-ink">
						<a
							href={project.href}
							target="_blank"
							rel="noopener noreferrer"
							className="group grid gap-1.5 px-2 py-5 hover:bg-ink hover:text-paper md:grid-cols-[15rem_minmax(0,1fr)_auto] md:items-baseline md:gap-10 md:px-4"
						>
							<span className="font-sign text-[1.375rem] font-semibold leading-tight">
								{project.name}
							</span>
							<span className="text-[1.0625rem] text-ink-soft group-hover:text-paper/80">
								{project.text}
							</span>
							<span className="flex items-center gap-1.5 font-sign text-[0.9875rem] font-medium text-ink-soft group-hover:text-paper/80">
								{project.host}
								<ExternalIcon />
							</span>
						</a>
					</li>
				))}
			</ul>
		</Container>
	</section>
);

const Footer = () => (
	<footer>
		<div aria-hidden="true" className="rail" />
		<Container className="flex flex-col gap-6 py-10 font-sign text-[1.0625rem] md:flex-row md:items-center md:justify-between">
			<p className="max-w-[46ch] text-ink-soft">
				BetterBahn ist ein unabhängiges Open-Source-Projekt und nicht mit der
				Deutschen Bahn AG verbunden. © 2025–2026
			</p>
			<nav aria-label="Rechtliches" className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
				<Link href="/impressum" className="link">
					Impressum
				</Link>
				<Link href="/datenschutz" className="link">
					Datenschutz
				</Link>
				<a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="link">
					GitHub
				</a>
			</nav>
		</Container>
	</footer>
);

export default function Home() {
	return (
		<>
			<Header />
			<main>
				<Hero />
				<Story />
				<Code />
				<Tips />
				<ProfiMode />
				<Projects />
			</main>
			<Footer />
		</>
	);
}
