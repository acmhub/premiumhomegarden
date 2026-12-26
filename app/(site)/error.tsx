"use client";

import { useEffect } from "react";
import Link from "next/link";
import LineSeparator from "@/components/ui/line-separator";

export default function SiteError({ error }: { error: Error & { digest?: string } }) {
	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<div className="container page-navbar-offset section-spacing">
			<h1 className="page-title">Eroare</h1>
			<LineSeparator />

			<p className="max-w-xl mx-auto text-center">
				Ne pare rău, s-a produs o eroare. Te rugăm să încerci mai târziu.
			</p>

			<Link href="/" className="button button-khaki font-cinzel w-fit mx-auto mt-10">
				Înapoi la prima pagină
			</Link>
		</div>
	);
}
