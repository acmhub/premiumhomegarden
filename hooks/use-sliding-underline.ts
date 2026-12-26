import { useCallback, useEffect, useRef, type SyntheticEvent } from "react";

/**
 * One underline that rests under the row's `data-current` item and slides to whichever item is hovered or focused.
 * It is positioned directly, so moving it never re-renders the row.
 */
export function useSlidingUnderline(pathname: string) {
	const rowRef = useRef<HTMLDivElement>(null);
	const underlineRef = useRef<HTMLSpanElement>(null);

	const place = useCallback((item: HTMLElement | null) => {
		const underline = underlineRef.current;
		if (!underline) return;

		if (item) underline.style.left = `${item.offsetLeft}px`;
		underline.style.width = `${item?.offsetWidth ?? 0}px`;
	}, []);

	const resetUnderline = useCallback(
		() => place(rowRef.current?.querySelector<HTMLElement>("[data-current]") ?? null),
		[place]
	);

	const moveUnderline = useCallback(
		(event: SyntheticEvent<HTMLElement>) => {
			// It only slides once the visitor interacts: the first placement and resizes are immediate.
			underlineRef.current?.classList.add("is-live");
			place(event.currentTarget);
		},
		[place]
	);

	useEffect(() => {
		resetUnderline();
	}, [pathname, resetUnderline]);

	useEffect(() => {
		const row = rowRef.current;
		if (!row) return;

		// Also runs when the fonts load, as they change the width of the items.
		const observer = new ResizeObserver(() => {
			underlineRef.current?.classList.remove("is-live");
			resetUnderline();
		});

		observer.observe(row);
		return () => observer.disconnect();
	}, [resetUnderline]);

	return { rowRef, underlineRef, moveUnderline, resetUnderline };
}
