import { useEffect, useEffectEvent, type RefObject } from "react";

export function useClickAway(ref: RefObject<HTMLElement | null>, onClickAway: () => void) {
	const handleClick = useEffectEvent((event: MouseEvent) => {
		if (ref.current && !ref.current.contains(event.target as Node)) onClickAway();
	});

	useEffect(() => {
		const listener = (event: MouseEvent) => handleClick(event);

		document.addEventListener("mousedown", listener);
		return () => document.removeEventListener("mousedown", listener);
	}, []);
}
