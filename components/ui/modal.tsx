"use client";

import { useEffect, useEffectEvent, useId, useRef, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";

interface ModalProps {
	title: string;
	children: React.ReactNode;
	onClose: () => void;
}

/** Open for as long as it is mounted. Render it only in response to a user action, never on the server. */
export default function Modal({ title, children, onClose }: ModalProps) {
	const closeButtonRef = useRef<HTMLButtonElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);
	const titleId = useId();

	const handleEscape = useEffectEvent((event: globalThis.KeyboardEvent) => {
		if (event.key === "Escape") onClose();
	});

	useEffect(() => {
		const previouslyFocused = document.activeElement;
		const listener = (event: globalThis.KeyboardEvent) => handleEscape(event);

		closeButtonRef.current?.focus({ preventScroll: true });
		document.body.classList.add("no-scroll");
		document.addEventListener("keydown", listener);

		return () => {
			document.removeEventListener("keydown", listener);
			document.body.classList.remove("no-scroll");
			if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus({ preventScroll: true });
		};
	}, []);

	/** The dialog has two stops, the close button and the scrollable content; Tab moves between them only. */
	const handleTab = (event: KeyboardEvent) => {
		if (event.key !== "Tab") return;

		event.preventDefault();
		const isOnButton = document.activeElement === closeButtonRef.current;
		(isOnButton ? contentRef : closeButtonRef).current?.focus();
	};

	return createPortal(
		<div
			className="fixed inset-0 z-50 flex animate-[fade_.25s_ease] items-center justify-center p-6"
			onKeyDown={handleTab}
		>
			<button
				type="button"
				tabIndex={-1}
				aria-label="Închide"
				className="absolute inset-0 bg-ink/[0.72]"
				onClick={onClose}
			/>

			<div
				className="relative flex max-h-[min(760px,100%)] w-[min(1080px,100%)] flex-col bg-white"
				role="dialog"
				aria-modal="true"
				aria-labelledby={titleId}
			>
				<div className="flex items-center justify-between gap-4 bg-navy py-3 pl-7 pr-3 text-white">
					<h2 className="title-3 !font-normal" id={titleId}>
						{title}
					</h2>
					<button
						type="button"
						aria-label="Închide"
						className="arrow !border-transparent"
						onClick={onClose}
						ref={closeButtonRef}
					>
						<svg
							aria-hidden="true"
							className="stroke-gold"
							width="18"
							height="18"
							viewBox="0 0 18 18"
							fill="none"
							strokeWidth="1.5"
						>
							<path d="M1 1L17 17M17 1L1 17" />
						</svg>
					</button>
				</div>

				<div className="overflow-y-auto overscroll-contain p-7" tabIndex={0} ref={contentRef}>
					{children}
				</div>
			</div>
		</div>,
		document.body
	);
}
