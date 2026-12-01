// Inhalte der Startseite an einem Ort, damit sie leicht zu pflegen sind.

export const REPO_URL = "https://github.com/BetterBahn/betterbahn";

// `date` und `duration` sind optional und werden nur angezeigt, wenn gesetzt.
export const videos = [
	{
		title: "Wie ich meine Bahnfahrt 84 % günstiger bekomme",
		date: "7. August 2025",
		duration: "9:37",
		url: "https://www.youtube.com/watch?v=SxKtI8f5QTU",
		text: "Wo alles anfing: Split-Ticketing erklärt und die erste Version von BetterBahn als eigene App.",
	},
	{
		title: "Better Bahn: Ein Update",
		date: "26. August 2025",
		duration: "5:05",
		url: "https://www.youtube.com/watch?v=Y_8XkzSNG9w",
		text: "Knapp drei Wochen und über tausend Kommentare später: wie es mit dem Projekt weiterging.",
	},
	{
		title: "BetterBahn React Native App",
		date: "1. November 2025",
		duration: "4:52",
		url: "https://youtu.be/aNwBhZp-5Cw",
		text: "BetterBahn als App fürs Handy, gebaut mit React Native. Nicht öffentlich gelistet.",
	},
	{
		title: "BetterBahn Beta Erklärung",
		date: "1. Mai 2026",
		duration: "11:03",
		url: "https://youtu.be/YmedyiDr77s",
		text: "Die Beta von BetterBahn im Detail erklärt. Nicht öffentlich gelistet.",
	},
	{
		title: "BetterBahn – Ist es vorbei?",
		date: null,
		duration: null,
		url: "https://youtu.be/rxvR6_oNbKk",
		text: "Warum BetterBahn eine Pause einlegt und wie es mit dem Projekt weitergeht.",
	},
];

export const tips = [
	{
		id: "split",
		title: "Split-Ticketing",
		text: "Statt eines Tickets für die ganze Strecke buchst du mehrere Teilstrecken für denselben Zug. Jede Teilstrecke hat ihren eigenen Sparpreis, zusammen ist das oft deutlich günstiger. Du bleibst einfach sitzen – der Zug muss nur am Zwischenhalt halten.",
	},
	{
		id: "beyond",
		title: "Über das Ziel hinaus buchen",
		text: "Manchmal ist die längere Strecke billiger als die kürzere, weil die Sparpreise je Strecke unterschiedlich verteilt sind. Dann buchst du einfach weiter und steigst an deinem eigentlichen Ziel aus.",
	},
	{
		id: "abroad",
		title: "Auslandspreise vergleichen",
		text: "Fährst du über die Grenze, schau dir dieselbe Verbindung auch bei der Bahn des Nachbarlandes an, etwa bei ÖBB, SBB, SNCF oder NS. Dort kostet sie manchmal deutlich weniger als auf bahn.de.",
	},
	{
		id: "early",
		title: "Früh buchen",
		text: "Sparpreise sind kontingentiert: Je mehr Plätze verkauft sind, desto teurer wird es. Wer früh bucht, fährt so gut wie immer günstiger.",
	},
	{
		id: "ends",
		title: "Am Zugende einsteigen",
		text: "Im ICE werden Reservierungen von der Mitte aus vergeben, und auch am Bahnsteig warten die meisten mittig. Vorne und hinten ist deshalb oft am meisten Platz. Wo welcher Wagen hält, zeigt dir die Wagenreihung, zum Beispiel bei bahn.expert.",
	},
	{
		id: "bonus",
		title: "Deutschlandticket bei der Bahn kaufen",
		text: "Kaufst du dein D-Ticket bei der DB, bekommst du jeden Monat BahnBonus-Punkte. Freifahrten in der 2. Klasse gibt es ab 750 Punkten – ein Jahr D-Ticket reicht damit für etwa eine Gratisfahrt durch Deutschland. Der genaue Punktepreis hängt von Strecke und Nachfrage ab.",
	},
];

export const projects = [
	{
		name: "bahn.expert",
		href: "https://bahn.expert/",
		host: "bahn.expert",
		text: "Abfahrtstafeln, Echtzeitdaten und Wagenreihungen – deutlich ausführlicher als im DB Navigator.",
	},
	{
		name: "Bahn-Vorhersage",
		href: "https://bahnvorhersage.de/",
		host: "bahnvorhersage.de",
		text: "Schätzt per Machine Learning, wie wahrscheinlich du deine Anschlüsse erreichst.",
	},
	{
		name: "Sparpreis Guru",
		href: "https://sparpreis.guru/",
		host: "sparpreis.guru",
		text: "Ein Bestpreis-Kalender: zeigt dir, an welchen Tagen deine Strecke am günstigsten ist.",
	},
	{
		name: "BahnBet",
		href: "https://bahn.bet/",
		host: "bahn.bet",
		text: "Satire mit Spielgeld: Wette darauf, wie viel Verspätung ein Fernzug haben wird.",
	},
	{
		name: "db-vendo-client",
		href: "https://github.com/public-transport/db-vendo-client",
		host: "github.com/public-transport",
		text: "JavaScript-Client für die Schnittstellen hinter bahn.de und dem DB Navigator. Die Grundlage vieler Bahn-Projekte.",
	},
	{
		name: "db-rest",
		href: "https://github.com/derhuerst/db-rest",
		host: "github.com/derhuerst",
		text: "Eine offene REST-API für Fahrplan- und Echtzeitdaten der Deutschen Bahn, praktisch für eigene Projekte.",
	},
];
