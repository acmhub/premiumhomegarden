"use client";

import { useState, useSyncExternalStore } from "react";
import { getStoredConsent, saveConsent, type ConsentStatus } from "@/lib/cookie-consent";

const subscribe = () => () => {};
const getServerConsent = () => undefined;

export default function CookieConsentToggle() {
	const storedConsent = useSyncExternalStore(subscribe, getStoredConsent, getServerConsent);
	const [newConsent, setNewConsent] = useState<ConsentStatus>();
	const isGranted = (newConsent ?? storedConsent) === "granted";

	const handleChange = () => {
		const status = isGranted ? "denied" : "granted";

		setNewConsent(status);
		saveConsent(status);
	};

	return (
		<label htmlFor="toggle-cookies" className="flex items-center w-fit mx-auto space-x-4 cursor-pointer">
			<span>Refuzate</span>
			<span className="relative">
				<input
					id="toggle-cookies"
					type="checkbox"
					role="switch"
					aria-label="Cookie-uri"
					className="sr-only peer"
					checked={isGranted}
					onChange={handleChange}
				/>
				<span className="block w-10 h-6 rounded-full shadow-inner bg-red-800 peer-checked:bg-emerald-700 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-khaki" />
				<span className="block absolute transition-all inset-y-0 left-0 w-4 h-4 m-1 rounded-full shadow peer-checked:right-0 peer-checked:left-auto bg-white" />
			</span>
			<span>Acceptate</span>
		</label>
	);
}
