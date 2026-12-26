import type { IconType } from "react-icons";

export interface ProductLink {
	path: string;
	label: string;
	icon: string;
	highlight: string;
}

export interface ProductGroup {
	label: string;
	links: ProductLink[];
}

export interface NavRoute {
	path: string;
	label: string;
	productGroups?: ProductGroup[];
}

export interface SocialLink {
	href: string;
	Icon: IconType;
	label: string;
}

/** An image with a heading and optional copy, used by the alternating product rows and carousels. */
export interface ProductVariant {
	source: string;
	title: string;
	descriptions?: string[];
	profile?: string;
}

export interface ProductModel {
	source: string;
	name: string;
}

export interface CustomisationCategory {
	label: string;
	items: {
		source: string;
		label: string;
	}[];
}

export interface ProfileSystem {
	id: number;
	manufacturer: string;
	model: string;
	manufacturerLogo: string;
	profileImage: string;
	usecases: string[];
	href: string;
	specs: {
		label: string;
		value: string | number;
	}[];
}

/** A paragraph, or a nested list of paragraphs. */
export type PolicyParagraph = string | PolicyParagraph[];
