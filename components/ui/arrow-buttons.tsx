interface ArrowButtonsProps {
	onPrevious: () => void;
	onNext: () => void;
	/** What the buttons move, for screen readers. */
	subject?: string;
}

const arrows = { previous: "M9 1L1 9l8 8", next: "M1 1l8 8-8 8" };

export default function ArrowButtons({ onPrevious, onNext, subject }: ArrowButtonsProps) {
	const suffix = subject ? `, ${subject}` : "";
	const buttons = [
		{ label: `Înapoi${suffix}`, path: arrows.previous, onClick: onPrevious },
		{ label: `Înainte${suffix}`, path: arrows.next, onClick: onNext },
	];

	return (
		<div className="flex flex-none">
			{buttons.map(({ label, path, onClick }) => (
				<button type="button" className="arrow" aria-label={label} onClick={onClick} key={label}>
					<svg
						aria-hidden="true"
						width="10"
						height="18"
						viewBox="0 0 10 18"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.5"
					>
						<path d={path} />
					</svg>
				</button>
			))}
		</div>
	);
}
