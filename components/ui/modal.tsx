"use client";

import { useEffect, useEffectEvent, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { AiOutlineClose } from "react-icons/ai";
import { useClickAway } from "@/hooks/use-click-away";

interface ModalProps {
	title: string;
	children: React.ReactNode;
	onClose: () => void;
}

/** Open for as long as it is mounted. Render it only in response to a user action, never on the server. */
export default function Modal({ title, children, onClose }: ModalProps) {
	const dialogRef = useRef<HTMLDivElement>(null);
	const titleId = useId();

	const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
		if (event.key === "Escape") onClose();
	});

	useEffect(() => {
		const previouslyFocused = document.activeElement;
		const listener = (event: KeyboardEvent) => handleKeyDown(event);

		dialogRef.current?.focus({ preventScroll: true });
		document.body.classList.add("no-scroll");
		document.addEventListener("keydown", listener);

		return () => {
			document.removeEventListener("keydown", listener);
			document.body.classList.remove("no-scroll");
			if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus({ preventScroll: true });
		};
	}, []);

	useClickAway(dialogRef, onClose);

	return createPortal(
		<>
			<div className="fixed top-0 left-0 h-screen w-screen bg-black/20 pointer-events-none z-[60]" />

			<div
				className="fixed top-1/2 left-1/2 h-fit w-max -translate-y-1/2 -translate-x-1/2 card divide-y p-0 z-[61] outline-none"
				role="dialog"
				aria-labelledby={titleId}
				tabIndex={-1}
				ref={dialogRef}
			>
				<div className="flex items-center justify-between p-2.5">
					<p className="font-cinzel text-lg" id={titleId}>
						{title}
					</p>
					<button className="block w-fit ml-auto" type="button" aria-label="Închide" onClick={onClose}>
						<AiOutlineClose className="h-6 w-6" />
					</button>
				</div>

				<div className="max-h-[80vh] w-max max-w-[90vw] lg:max-w-5xl overflow-y-auto">{children}</div>
			</div>
		</>,
		document.body
	);
}
