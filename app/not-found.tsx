import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/layout/site-footer";
import SiteHeader from "@/components/layout/site-header";
import LineSeparator from "@/components/ui/line-separator";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
	title: `Oops | ${SITE_NAME}`,
	robots: "noindex, nofollow",
};

export default function NotFound() {
	return (
		<>
			<SiteHeader />

			<main className="font-maven">
				<div className="container page-navbar-offset section-spacing">
					<h1 className="page-title">
						<span className="text-base">Eroare</span>
						<br />
						<span className="text-8xl">404</span>
					</h1>
					<LineSeparator />

					<p className="max-w-xl mx-auto text-center">
						Ne pare rău, însă pagina pe care ai solicitat-o nu mai există.
					</p>

					<Link href="/" className="button button-khaki font-cinzel w-fit mx-auto mt-10">
						Înapoi la prima pagină
					</Link>
				</div>
			</main>

			<SiteFooter />
		</>
	);
}
