// Abstrakter Zug im E-Ink-Stil: Graustufen nur als Punktraster (Dithering),
// Signalgrün als einzige Farbe. Er rollt ein und hält vor dem Prellbock –
// das Projekt macht ja gerade Pause.

const LEAD_PATH =
	"M8 52 H168 C204 52 230 76 239 100 C241 106 238 110 232 110 H8 C3.6 110 0 106.4 0 102 V60 C0 55.6 3.6 52 8 52 Z";

const Wheels = ({ xs }) =>
	xs.map((x) => (
		<g key={x}>
			<circle cx={x} cy={112} r={6} className="fill-ink" />
			<circle cx={x} cy={112} r={1.8} className="fill-paper" />
		</g>
	));

const Windows = ({ xs }) =>
	xs.map((x) => (
		<rect
			key={x}
			x={x}
			y={62}
			width={24}
			height={18}
			rx={3}
			fill="url(#dither)"
			className="stroke-ink"
			strokeWidth={2}
		/>
	));

const SLEEPERS = Array.from({ length: 53 }, (_, i) => 4 + i * 18);

export const HeroTrain = () => (
	<div
		aria-hidden="true"
		className="mt-14 h-[clamp(104px,14vw,164px)] w-full md:mt-20"
	>
		<svg
			viewBox="0 0 1000 140"
			preserveAspectRatio="xMaxYMax slice"
			className="h-full w-full"
		>
			<defs>
				<pattern
					id="dither"
					width="4"
					height="4"
					patternUnits="userSpaceOnUse"
				>
					<rect width="4" height="4" className="fill-paper" />
					<circle cx="1" cy="1" r="0.95" className="fill-ink" />
					<circle cx="3" cy="3" r="0.95" className="fill-ink" />
				</pattern>
				<pattern
					id="dither-light"
					width="5"
					height="5"
					patternUnits="userSpaceOnUse"
				>
					<circle cx="1.5" cy="1.5" r="0.9" className="fill-ink-soft" />
				</pattern>
				<clipPath id="clip-lead">
					<path d={LEAD_PATH} />
				</clipPath>
				<clipPath id="clip-mid">
					<rect x="0" y="52" width="200" height="58" rx="8" />
				</clipPath>

				{/* Triebkopf */}
				<g id="lead-car">
					<path d={LEAD_PATH} className="fill-paper" />
					<g clipPath="url(#clip-lead)">
						<rect x="0" y="89" width="240" height="6" className="fill-signal" />
						<rect x="0" y="100" width="240" height="10" fill="url(#dither)" />
					</g>
					<Windows xs={[14, 44, 74, 104, 134]} />
					<path
						d="M172 60 C196 61 214 72 224 86 H182 C176.5 86 172 81.5 172 76 Z"
						className="fill-ink"
					/>
					<path
						d={LEAD_PATH}
						fill="none"
						className="stroke-ink"
						strokeWidth="3"
						strokeLinejoin="round"
					/>
					<rect x="14" y="107" width="54" height="4" rx="2" className="fill-ink" />
					<rect x="172" y="107" width="54" height="4" rx="2" className="fill-ink" />
					<Wheels xs={[26, 56, 184, 214]} />
				</g>

				{/* Mittelwagen mit Stromabnehmer */}
				<g id="mid-car">
					<path
						d="M36 51 L56 37 L42 25 M30 24 H64"
						fill="none"
						className="stroke-ink"
						strokeWidth="2.2"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
					<rect x="0" y="52" width="200" height="58" rx="8" className="fill-paper" />
					<g clipPath="url(#clip-mid)">
						<rect x="0" y="89" width="200" height="6" className="fill-signal" />
						<rect x="0" y="100" width="200" height="10" fill="url(#dither)" />
					</g>
					<Windows xs={[14, 44, 74, 104, 134, 162]} />
					<rect
						x="0"
						y="52"
						width="200"
						height="58"
						rx="8"
						fill="none"
						className="stroke-ink"
						strokeWidth="3"
					/>
					<rect x="14" y="107" width="54" height="4" rx="2" className="fill-ink" />
					<rect x="132" y="107" width="54" height="4" rx="2" className="fill-ink" />
					<Wheels xs={[26, 56, 144, 174]} />
				</g>

				<g id="train">
					<use href="#lead-car" transform="translate(444 0) scale(-1 1)" />
					<rect x="443" y="92" width="10" height="7" className="fill-ink" />
					<use href="#mid-car" transform="translate(452 0)" />
					<rect x="651" y="92" width="10" height="7" className="fill-ink" />
					<use href="#lead-car" transform="translate(660 0)" />
				</g>
			</defs>

			{/* Oberleitung */}
			<g className="stroke-ink-soft" strokeWidth="3" strokeLinecap="round">
				<path d="M120 10 V119 M120 15 H164 M152 15 V23" fill="none" />
				<path d="M560 10 V119 M560 15 H604 M592 15 V23" fill="none" />
			</g>
			<line
				x1="0"
				y1="23"
				x2="944"
				y2="23"
				className="stroke-ink"
				strokeWidth="1.5"
			/>

			{/* Ein Vogel, der sich nicht stören lässt */}
			<g className="fill-ink">
				<ellipse cx="792" cy="17" rx="6.5" ry="4.5" />
				<circle cx="798" cy="12" r="3.2" />
				<path d="M800.5 11 L805 12.2 L800.5 13.4 Z" />
				<path d="M786.5 16 L779 12.5 L787.5 19.5 Z" />
				<rect x="791" y="20" width="1.4" height="3" />
			</g>

			{/* Gleisbett, Schwellen, Schiene */}
			<rect x="0" y="121" width="946" height="12" fill="url(#dither-light)" />
			{SLEEPERS.map((x) => (
				<rect key={x} x={x} y="118" width="10" height="7" className="fill-ink-soft" />
			))}
			<line
				x1="0"
				y1="119"
				x2="948"
				y2="119"
				className="stroke-ink"
				strokeWidth="3"
			/>

			{/* Prellbock */}
			<path
				d="M950 119 L962 93 H974 V119 Z"
				fill="url(#dither)"
				className="stroke-ink"
				strokeWidth="2.5"
				strokeLinejoin="round"
			/>
			<rect
				x="941"
				y="91"
				width="11"
				height="16"
				rx="2.5"
				className="fill-signal stroke-ink"
				strokeWidth="2.5"
			/>

			<use href="#train" className="train" />
		</svg>
	</div>
);
