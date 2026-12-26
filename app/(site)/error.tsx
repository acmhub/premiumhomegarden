"use client";

import { useEffect } from "react";
import Link from "next/link";
import TitleBand from "@/components/ui/title-band";

export default function SiteError({ error }: { error: Error & { digest?: string } }) {
	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<>
			<TitleBand>Eroare</TitleBand>

			<section className="section bg-white">
				<div className="wrap">
					<p className="lead max-w-xl">Ne pare rău, s-a produs o eroare. Te rugăm să încerci mai târziu.</p>
					<Link href="/" className="btn btn-navy mt-8">
						Înapoi la prima pagină
					</Link>
				</div>
			</section>
		</>
	);
}
