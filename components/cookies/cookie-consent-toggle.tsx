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
		<section className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 bg-mist p-[clamp(28px,3.4vw,48px)]">
			<p className="title-3 !text-[22px]" id="cookie-consent">
				Modificați mai jos utilizarea cookie-urilor
			</p>

			<div className="flex items-center gap-4 font-medium">
				<span className={isGranted ? "text-[#6b6e7c]" : ""}>Refuzate</span>
				<button
					type="button"
					role="switch"
					aria-checked={isGranted}
					aria-labelledby="cookie-consent"
					className="relative h-11 w-16"
					onClick={handleChange}
				>
					<span
						className={`absolute inset-x-0 top-1.5 h-8 transition-colors duration-[250ms] ${isGranted ? "bg-gold-dark" : "bg-[#8a8d9b]"}`}
					/>
					<span
						className={`absolute left-1 top-2.5 h-6 w-6 bg-white transition-transform duration-300 ease-glide ${isGranted ? "translate-x-8" : ""}`}
					/>
				</button>
				<span className={isGranted ? "" : "text-[#6b6e7c]"}>Acceptate</span>
			</div>
		</section>
	);
}
