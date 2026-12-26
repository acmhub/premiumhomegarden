import Link from "next/link";
import { emailLink, phoneLink, socialNetworks } from "@/data/socials";
import Navigation from "./navigation";

export default function SiteHeader() {
	return (
		<header>
			<div className="relative bg-gunmetal border-b border-zinc-600 font-cinzel text-white flex items-center justify-center text-center px-5 py-2.5 z-50">
				<Link href="/contact" className="hover:underline underline-offset-2">
					Solicită o ofertă de preț. Gratuit!
				</Link>
			</div>

			<Navigation>
				<Link
					href="/contact"
					className="block button button-khaki font-cinzel max-lg:w-fit max-lg:mx-auto max-lg:my-12"
				>
					Solicită ofertă
				</Link>

				<div className="lg:hidden flex flex-col justify-center items-center font-cinzel text-khaki">
					{[emailLink, phoneLink].map(({ href, Icon, label }) => (
						<a
							href={href}
							target="_blank"
							rel="noopener noreferrer"
							className="flex flex-col items-center justify-center mb-8 gap-2"
							key={href}
						>
							<Icon className="h-6 w-6" />
							<p>{label}</p>
						</a>
					))}

					<div className="flex items-center gap-10">
						{socialNetworks.map(({ href, Icon, label }) => (
							<a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} key={href}>
								<Icon className="h-6 w-6" />
							</a>
						))}
					</div>
				</div>
			</Navigation>
		</header>
	);
}
