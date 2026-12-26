import { useCallback, useEffect, useRef, useState } from "react";

/** Tracks the position of an underline that slides between sibling tabs, relative to the first one. */
export function useTabUnderline<T extends HTMLElement>(activeIndex: number) {
	const tabs = useRef<(T | null)[]>([]);
	const [underline, setUnderline] = useState({ left: 0, width: 0 });

	const registerTab = useCallback((index: number, element: T | null) => {
		tabs.current[index] = element;
	}, []);

	const moveUnderline = useCallback((index: number) => {
		const firstTab = tabs.current[0];
		const tab = tabs.current[index];
		if (!firstTab || !tab) return;

		const { left, width } = tab.getBoundingClientRect();
		setUnderline({ left: left - firstTab.getBoundingClientRect().left, width });
	}, []);

	const resetUnderline = useCallback(() => moveUnderline(activeIndex), [activeIndex, moveUnderline]);

	useEffect(() => resetUnderline(), [resetUnderline]);

	return { registerTab, underline, moveUnderline, resetUnderline };
}
