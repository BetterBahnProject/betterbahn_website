import localFont from "next/font/local";
import "./globals.css";

const chillax = localFont({
	variable: "--font-chillax",
	src: [
		{ path: "../public/font/Chillax-Light.otf", weight: "300", style: "normal" },
		{ path: "../public/font/Chillax-Regular.otf", weight: "400", style: "normal" },
		{ path: "../public/font/Chillax-Medium.otf", weight: "500", style: "normal" },
		{ path: "../public/font/Chillax-Semibold.otf", weight: "600", style: "normal" },
		{ path: "../public/font/Chillax-Bold.otf", weight: "700", style: "normal" },
	],
});

export const metadata = {
	title: "BetterBahn",
	description:
		"BetterBahn macht Pause. Hier findest du den Code, die ganze Story in Videos und Tipps für günstigeres Bahnfahren.",
};

export const viewport = {
	themeColor: "#ecece7",
};

export default function RootLayout({ children }) {
	return (
		<html lang="de" className={chillax.variable}>
			<body className="antialiased">
				{children}
			</body>
		</html>
	);
}
