import Link from "next/link";
import { emailLink, phoneLink } from "@/data/socials";
import Navigation from "./navigation";

export default function SiteHeader() {
	return (
		<>
			<div className="border-b border-white/[0.12] bg-navy text-base text-white/[0.88] sm:text-[17px]">
				<div className="wrap flex min-h-11 items-center justify-between gap-4 leading-[1.6]">
					<Link href="/contact" className="link-light py-2.5">
						Solicită o ofertă de preț. Gratuit!
					</Link>

					<div className="flex gap-8">
						<a href={phoneLink.href} className="link-light whitespace-nowrap py-2.5">
							{phoneLink.label}
						</a>
						<a href={emailLink.href} className="link-light py-2.5 max-sm:hidden">
							{emailLink.label}
						</a>
					</div>
				</div>
			</div>

			<Navigation />
		</>
	);
}
