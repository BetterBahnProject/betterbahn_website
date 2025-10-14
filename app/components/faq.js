"use client";

import { useState } from "react";

export const FAQ = ({ question, children }) => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div className="border border-white/50 rounded-xl">
			<button
				onClick={() => setIsOpen(!isOpen)}
				className="cursor-pointer w-full py-3 px-4 flex justify-between items-center text-left"
			>
				<span className="font-semibold">{question}</span>
				<svg
					className={`w-5 h-5 transition-transform ${
						isOpen ? "rotate-180" : ""
					}`}
					fill="none"
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth="2"
					viewBox="0 0 24 24"
					stroke="currentColor"
				>
					<path d="M19 9l-7 7-7-7"></path>
				</svg>
			</button>
			<div
				className={`transition-all overflow-hidden ${
					/**
					 * "calc-size(auto)" is unsupported by browsers as of writing,
					 * but degrades gracefully (no animation).
					 */
					isOpen ? "h-[calc-size(auto)]" : "h-0"
				}`}
			>
				<div className="px-4 pb-4 flex flex-col gap-3">{children}</div>
			</div>
		</div>
	);
};
