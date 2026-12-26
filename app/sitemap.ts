import type { MetadataRoute } from "next";
import { navRoutes, productLinks } from "@/data/routes";
import { SITE_URL } from "@/lib/site";

const legalPaths = ["/politica-confidentialitate", "/politica-cookies"];

export default function sitemap(): MetadataRoute.Sitemap {
	const paths = [...navRoutes.map(({ path }) => path), ...legalPaths, ...productLinks.map(({ path }) => path)];
	const lastModified = new Date();

	return paths.map((path) => ({
		url: path === "/" ? SITE_URL : SITE_URL + path,
		lastModified,
		changeFrequency: "daily",
		priority: 0.7,
	}));
}
