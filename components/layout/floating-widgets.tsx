"use client";

import dynamic from "next/dynamic";

// None of these is visible on first paint, so they load after the page is interactive.
const BackToTop = dynamic(() => import("./back-to-top"), { ssr: false });
const ContactFab = dynamic(() => import("./contact-fab"), { ssr: false });
const CookieBanner = dynamic(() => import("@/components/cookies/cookie-banner"), { ssr: false });
const Toaster = dynamic(() => import("./toaster"), { ssr: false });

export default function FloatingWidgets() {
	return (
		<>
			<BackToTop />
			<ContactFab />
			<CookieBanner />
			<Toaster />
		</>
	);
}
