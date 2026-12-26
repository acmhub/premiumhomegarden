import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/layout/site-footer";
import SiteHeader from "@/components/layout/site-header";
import TitleBand from "@/components/ui/title-band";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
	title: `Oops | ${SITE_NAME}`,
	robots: "noindex, nofollow",
};

export default function NotFound() {
	return (
		<>
			<SiteHeader />

			<main>
				<TitleBand>Eroare 404</TitleBand>

				<section className="section bg-white">
					<div className="wrap">
						<p className="lead max-w-xl">Ne pare rău, însă pagina pe care ai solicitat-o nu mai există.</p>
						<Link href="/" className="btn btn-navy mt-8">
							Înapoi la prima pagină
						</Link>
					</div>
				</section>
			</main>

			<SiteFooter />
		</>
	);
}
