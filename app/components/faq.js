// Native <details>: funktioniert ohne JavaScript und ist per Tastatur bedienbar.
export const FAQ = ({ question, children }) => (
	<details className="group border-b-2 border-ink">
		<summary className="flex items-center justify-between gap-6 py-4 font-sign text-[1.1875rem] font-semibold leading-snug">
			{question}
			<svg
				viewBox="0 0 24 24"
				aria-hidden="true"
				className="summary-icon size-5 shrink-0 fill-none stroke-ink"
				strokeWidth="2.5"
				strokeLinecap="round"
			>
				<path d="M12 4 V20 M4 12 H20" />
			</svg>
		</summary>
		<div className="details-body space-y-3 pb-6 text-[1.0625rem] text-ink-soft">
			{children}
		</div>
	</details>
);
