"use client";

import { useState } from "react";

const FAQ = ({ question, children }) => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div className="border border-white/50 rounded-xl">
			<button
				onClick={() => setIsOpen(!isOpen)}
				className="w-full py-3 px-4 flex justify-between items-center text-left "
			>
				<span className="font-semibold ">{question}</span>
				<svg
					className={`w-5 h-5 transition-transform duration-300 ${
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
				className={`overflow-hidden transition-all duration-300 ease-in-out ${
					isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
				}`}
			>
				<div className="px-4 pb-4 flex flex-col gap-3">{children}</div>
			</div>
		</div>
	);
};

export default FAQ;
