import type { Metadata, Viewport } from "next";
import { Alegreya, Alegreya_Sans, Cinzel } from "next/font/google";
import MotionProvider from "@/components/layout/motion-provider";
import { SITE_URL } from "@/lib/site";

import "./globals.css";

const cinzel = Cinzel({
	weight: ["400", "500"],
	subsets: ["latin", "latin-ext"],
	variable: "--font-cinzel",
});

const alegreyaSans = Alegreya_Sans({
	weight: ["400", "500"],
	subsets: ["latin", "latin-ext"],
	variable: "--font-alegreya-sans",
});

/** Used for the testimonials only. */
const alegreya = Alegreya({
	weight: "400",
	subsets: ["latin", "latin-ext"],
	variable: "--font-alegreya",
	preload: false,
});

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	manifest: "/site.webmanifest",
	icons: {
		icon: [
			{ url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
			{ url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
		],
		apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
		other: { rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#5bbad5" },
	},
	other: { "msapplication-TileColor": "#2b5797" },
};

export const viewport: Viewport = {
	themeColor: "#ffffff",
};

// Pages are static; a daily refresh keeps the footer's copyright year current without a redeploy.
export const revalidate = 86400;

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="ro" className={`${cinzel.variable} ${alegreyaSans.variable} ${alegreya.variable}`}>
			<body>
				<MotionProvider>{children}</MotionProvider>
			</body>
		</html>
	);
}
