import type { ConsentStatus } from "./cookie-consent";

declare global {
	interface Window {
		gtag?: (...args: unknown[]) => void;
	}
}

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export function updateAnalyticsConsent(status: ConsentStatus) {
	window.gtag?.("consent", "update", { ad_storage: status, analytics_storage: status });
}

export function trackPageView(path: string) {
	if (GA_MEASUREMENT_ID) window.gtag?.("config", GA_MEASUREMENT_ID, { page_path: path });
}
