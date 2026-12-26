import Cookies from "js-cookie";
import { updateAnalyticsConsent } from "./analytics";

export type ConsentStatus = "granted" | "denied";

export const CONSENT_COOKIE = "cookie_consent";
const GRANTED_EXPIRY_DAYS = 14;
const RELOAD_DELAY_MS = 200;

export function getStoredConsent() {
	return Cookies.get(CONSENT_COOKIE) as ConsentStatus | undefined;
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

/** Stores the visitor's choice, then reloads so that every script starts with it. */
export function saveConsent(status: ConsentStatus) {
	updateAnalyticsConsent(status);

	if (status === "denied") {
		removeOtherCookies();
		Cookies.set(CONSENT_COOKIE, status);
	} else {
		Cookies.set(CONSENT_COOKIE, status, { expires: GRANTED_EXPIRY_DAYS });
	}

	setTimeout(() => window.location.reload(), RELOAD_DELAY_MS);
}
