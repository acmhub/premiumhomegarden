import { useEffect, useState, type RefObject } from "react";

/** Whether the page has scrolled past the marker, an empty element right before a sticky one. */
export function useIsStuck(markerRef: RefObject<HTMLElement | null>) {
	const [isStuck, setIsStuck] = useState(false);

	useEffect(() => {
		const marker = markerRef.current;
		if (!marker) return;

		const observer = new IntersectionObserver((entries) => setIsStuck(!entries[entries.length - 1].isIntersecting));

		observer.observe(marker);
		return () => observer.disconnect();
	}, [markerRef]);

	return isStuck;
}
