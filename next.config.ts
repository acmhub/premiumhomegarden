import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	images: {
		formats: ["image/webp"],
		qualities: [75, 85],
	},
	async rewrites() {
		// The sitemap used to be split in two files. Keep the second address working for search engines.
		return [{ source: "/sitemap-0.xml", destination: "/sitemap.xml" }];
	},
};

export default nextConfig;
