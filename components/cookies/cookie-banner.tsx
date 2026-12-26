"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { getStoredConsent, saveConsent, type ConsentStatus } from "@/lib/cookie-consent";

const APPEAR_DELAY_MS = 1000;

export default function CookieBanner() {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		if (getStoredConsent()) return;

		const timeout = setTimeout(() => setIsVisible(true), APPEAR_DELAY_MS);
		return () => clearTimeout(timeout);
	}, []);

	const handleConsent = (status: ConsentStatus) => {
		saveConsent(status);
		setIsVisible(false);
	};

	return (
		<AnimatePresence>
			{isVisible && (
				<m.div
					initial={{ opacity: 0, y: 50 }}
					animate={{ opacity: 1, y: 0, transition: { type: "spring", stiffness: 75 } }}
					exit={{ opacity: 0, y: 50 }}
					role="region"
					aria-label="Cookie-uri"
					className="fixed bottom-4 left-4 z-30 w-[calc(100%-32px)] max-w-[420px] border border-gold bg-navy p-6 text-white"
				>
					<p className="text-[17px] leading-[1.45] text-white/[0.88]">
						Acest site utilizează cookie-uri pentru a-ți oferi cea mai bună experiență posibilă. Prin
						continuarea navigării pe site, ești de acord cu utilizarea cookie-urilor conform politicii
						noastre. Pentru mai multe informații despre modul în care folosim cookie-urile și cum le poți
						gestiona, te rugăm să consulți{" "}
						<Link href="/politica-cookies" className="text-gold-light underline underline-offset-[3px]">
							politica de cookie-uri.
						</Link>
					</p>

					<div className="mt-5 flex gap-3">
						<button
							className="btn btn-ghost min-h-11 flex-1 px-4"
							type="button"
							onClick={() => handleConsent("denied")}
						>
							Refuz
						</button>
						<button
							className="btn btn-gold min-h-11 flex-1 px-4"
							type="button"
							onClick={() => handleConsent("granted")}
						>
							Accept
						</button>
					</div>
				</m.div>
			)}
		</AnimatePresence>
	);
}
