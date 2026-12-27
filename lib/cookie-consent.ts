import Cookies from "js-cookie";
import { updateAnalyticsConsent } from "./analytics";

export type ConsentStatus = "granted" | "denied";

export const CONSENT_COOKIE = "cookie_consent";
const GRANTED_EXPIRY_DAYS = 14;

const listeners = new Set<() => void>();
// Keeps the choice until the page is closed if the browser does not store cookies.
let sessionConsent: ConsentStatus | undefined;

export function getStoredConsent() {
	return (Cookies.get(CONSENT_COOKIE) as ConsentStatus | undefined) ?? sessionConsent;
}

/** Calls `listener` whenever the visitor makes a choice, wherever on the page that is. */
export function subscribeToConsent(listener: () => void) {
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
	};
}

function removeOtherCookies() {
	// Google Analytics stores its cookies on the whole domain, so they have to be removed from there too.
	const domain = window.location.hostname.replace(/^www\./, "");

	for (const name of Object.keys(Cookies.get())) {
		if (name === CONSENT_COOKIE) continue;
		Cookies.remove(name);
		Cookies.remove(name, { domain });
	}
}

/** Clears leftover cookies unless the visitor accepted them. */
export function enforceStoredConsent() {
	if (getStoredConsent() !== "granted") removeOtherCookies();
}

/** Stores the visitor's choice and applies it at once: Google Analytics follows it without a reload. */
export function saveConsent(status: ConsentStatus) {
	updateAnalyticsConsent(status);

	if (status === "denied") {
		removeOtherCookies();
		Cookies.set(CONSENT_COOKIE, status);
	} else {
		Cookies.set(CONSENT_COOKIE, status, { expires: GRANTED_EXPIRY_DAYS });
	}

	sessionConsent = status;
	listeners.forEach((listener) => listener());
}
