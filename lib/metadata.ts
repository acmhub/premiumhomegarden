import type { Metadata } from "next";
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";

interface PageMetadata {
	title?: string;
	description?: string;
	/** Path of the page, starting with a slash. */
	canonical: string;
}

export function createMetadata({ title, description = DEFAULT_DESCRIPTION, canonical }: PageMetadata): Metadata {
	const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
	const url = SITE_URL + canonical;

	return {
		title: fullTitle,
		description,
		robots: "index, follow",
		alternates: { canonical: url },
		openGraph: { title: fullTitle, description, url },
	};
}
