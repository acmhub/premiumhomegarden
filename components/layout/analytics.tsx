"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { GA_MEASUREMENT_ID, trackPageView } from "@/lib/analytics";
import { CONSENT_COOKIE, enforceStoredConsent } from "@/lib/cookie-consent";

export default function Analytics() {
	const pathname = usePathname();
	const trackedPathname = useRef(pathname);

	useEffect(() => {
		// The inline script below reports the first page; only later navigations are tracked here.
		if (trackedPathname.current !== pathname) {
			trackedPathname.current = pathname;
			trackPageView(window.location.pathname + window.location.search);
		}

		enforceStoredConsent();
	}, [pathname]);

	if (!GA_MEASUREMENT_ID) return null;

	return (
		<>
			<Script
				src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
				strategy="lazyOnload"
			/>
			{/* Consent comes before anything else: only visitors who accepted cookies are tracked with them. */}
			<Script id="google-analytics">
				{`
					window.dataLayer = window.dataLayer || [];
					function gtag(){dataLayer.push(arguments);}
					var consent = /(^|; )${CONSENT_COOKIE}=granted(;|$)/.test(document.cookie) ? 'granted' : 'denied';
					gtag('consent', 'default', { ad_storage: consent, analytics_storage: consent });
					gtag('js', new Date());
					gtag('config', '${GA_MEASUREMENT_ID}', { page_path: window.location.pathname });
				`}
			</Script>
		</>
	);
}
